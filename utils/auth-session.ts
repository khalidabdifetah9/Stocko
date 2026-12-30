import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import { cache } from "react";
export const GetSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});
