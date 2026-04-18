import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Allow ngrok to skip browser warning for all resources
  response.headers.set("ngrok-skip-browser-warning", "true");

  // Ensure proper CORS for fonts
  if (request.nextUrl.pathname.startsWith("/fonts/")) {
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
