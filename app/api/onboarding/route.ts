import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { branch, branchMembers } from "@/db/schema";
import { user } from "@/db/schema/auth";
import { GetSession } from "@/utils/auth-session";

const ALLOWED_SECTORS = new Set(["pharmacy", "cosmetics", "minimarket"]);

type OnboardingBody = {
  storeName?: unknown;
  sector?: unknown;
  phone?: unknown;
};

export async function POST(req: NextRequest) {
  try {
    const session = await GetSession();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in again." },
        { status: 401 }
      );
    }

    let body: OnboardingBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const storeName =
      typeof body.storeName === "string" ? body.storeName.trim() : "";
    const sector = typeof body.sector === "string" ? body.sector.trim() : "";
    const rawPhone = typeof body.phone === "string" ? body.phone.trim() : "";

    if (storeName.length < 2 || storeName.length > 100) {
      return NextResponse.json(
        { error: "Store name must be between 2 and 100 characters." },
        { status: 400 }
      );
    }

    if (!ALLOWED_SECTORS.has(sector)) {
      return NextResponse.json(
        { error: "Invalid sector. Choose pharmacy, cosmetics, or minimarket." },
        { status: 400 }
      );
    }

    // Check if the user already has a phone number on file
    const [existingUser] = await db
      .select({ id: user.id, phone: user.phone })
      .from(user)
      .where(eq(user.id, session.user.id))
      .limit(1);

    if (!existingUser) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const needsPhone = !existingUser.phone;
    if (needsPhone && rawPhone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone number for SMS alerts." },
        { status: 400 }
      );
    }

    const userId = session.user.id;
    const branchId = crypto.randomUUID();
    const memberId = crypto.randomUUID();

    const result = await db.transaction(async (tx) => {
      // Prevent duplicate onboarding if the user double-clicked or already has a branch
      const existingMembership = await tx
        .select({ branchId: branchMembers.branchId })
        .from(branchMembers)
        .where(eq(branchMembers.userId, userId))
        .limit(1);

      if (existingMembership.length > 0) {
        return { alreadyOnboarded: true, branchId: existingMembership[0].branchId };
      }

      await tx.insert(branch).values({
        id: branchId,
        name: storeName,
        sector,
      });

      await tx.insert(branchMembers).values({
        id: memberId,
        userId,
        branchId,
        role: "owner",
      });

      if (needsPhone && rawPhone) {
        await tx
          .update(user)
          .set({ phone: rawPhone })
          .where(and(eq(user.id, userId)));
      }

      return { alreadyOnboarded: false, branchId };
    });

    if (result.alreadyOnboarded) {
      return NextResponse.json(
        { error: "Store already exists for this account.", branchId: result.branchId },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { ok: true, branchId: result.branchId },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/onboarding]", err);
    return NextResponse.json(
      { error: "Could not complete onboarding. Please try again." },
      { status: 500 }
    );
  }
}
