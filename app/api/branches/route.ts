import { NextResponse, NextRequest } from "next/server";
import { GetSession } from "@/utils/auth-session";
import { batch, branchMembers } from "@/db";
import { db } from "@/db";
interface bodyType {
  name: unknown;
  address: unknown;
}

export async function POST(req: NextRequest) {
  try {
    const session = await GetSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized User" }, { status: 401 });
    }
    let body: bodyType;
    try {
      body = (await req.json()) as bodyType;
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400 },
      );
    }
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Branch name must be between 2 and 100 characters." },
        { status: 400 },
      );
    }

    if (!address) {
      return NextResponse.json(
        { error: "Branch location is required." },
        { status: 400 },
      );
    }
    const userId = session.user.id;
    const branchId = crypto.randomUUID();
    const memberId = crypto.randomUUID();

    await db.transaction(async (tx) => {
      await tx.insert(batch).values({
        id: branchId,
        name,
        address,
      });

      await tx.insert(branchMembers).values({
        id: memberId,
        userId,
        branchId,
        role: "Owner",
      });
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not create branch. Please try again." },
      { status: 500 },
    );
  }
}
