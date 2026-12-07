import { NextResponse } from "next/server";
import { CUSTOMER_COOKIE_NAME } from "@/lib/server/customerAuth";

export async function POST() {
  const res = NextResponse.json({ loggedOut: true });
  res.cookies.set(CUSTOMER_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
