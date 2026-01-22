// import { NextResponse } from "next/server";
// import { verifyToken } from "./lib/jwt";

// export function middleware(request) {
//   const token = request.cookies.get('token')?.value;
//   console.log('token issss',token)
//   const pathname = request.nextUrl.pathname;
//   if (pathname.startsWith("/dashboard")) {
//     if (!token) {
//       return NextResponse.redirect(new URL("/", request.url));
//     }
//     try {
//       verifyToken(token);
//       return NextResponse.next()
//     } catch (err) {
//       return NextResponse.redirect(new URL("/", request.url));
//     }
//   }
// }
// export const config = {
//   matcher: ["/dashboard/:path*"]
// };

import { NextResponse } from "next/server";
import { verifyToken } from "./lib/jwt";

export function middleware(request) {

  const token = request.cookies.get("token")?.value;
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/dashboard")) {
    console.log('middlewarendjn')
    if (!token) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    try {
        console.log('befor verify')
        const value=verifyToken(token);
        console.log(value)
      // IMPORTANT
      return NextResponse.next();

    } catch (err) {
        console.log('exit')
      return NextResponse.redirect(new URL("/", request.url));
    }

  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
