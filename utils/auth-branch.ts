import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { branch, branchMembers } from "@/db/schema";

export const getUserBranches = cache(async (userId: string) => {
  return db
    .select({
      branchId: branch.id,
      name: branch.name,
      address: branch.address,
      role: branchMembers.role,
    })
    .from(branchMembers)
    .innerJoin(branch, eq(branchMembers.branchId, branch.id))
    .where(eq(branchMembers.userId, userId));
});

export type UserBranch = Awaited<ReturnType<typeof getUserBranches>>[number];
