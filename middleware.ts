import { NextRequest, NextResponse } from 'next/server';
import { cookieConfig } from '@app/data-access/cookies';
import { navigationConfig } from '@app/utils/navigation';

const publicRoutes = Object.values(navigationConfig.routes.public);
const privateRoutes = [navigationConfig.routes.private.dashboard];

const isPathnameMatchingRoutes = (pathnameToCompare: string, routes: Array<string>): boolean => {
  return routes.some((route) =>
    [pathnameToCompare, route].includes('/') ? pathnameToCompare === route : pathnameToCompare.startsWith(route),
  );
};

const redirectToPage = (request: NextRequest, route: string): NextResponse => {
  return NextResponse.redirect(new URL(route, request.url));
};

export default function middleware(request: NextRequest): NextResponse {
  const pathname = request.nextUrl.pathname;
  const isAuthenticated = request.cookies.get(cookieConfig.keys.isAuthenticated)?.value === 'true';

  if (!isAuthenticated && isPathnameMatchingRoutes(pathname, privateRoutes)) {
    return redirectToPage(request, navigationConfig.routes.public.root);
  }

  if (isAuthenticated && isPathnameMatchingRoutes(pathname, publicRoutes)) {
    return redirectToPage(request, navigationConfig.routes.private.dashboard);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};