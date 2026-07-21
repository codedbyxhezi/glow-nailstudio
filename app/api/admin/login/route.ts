import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  getAdminCookieMaxAge,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

type LoginBody = {
  username?: unknown;
  password?: unknown;
  remember?: unknown;
};

type LoginAttempt = {
  count: number;
  resetAt: number;
};

const LOGIN_LIMIT = 5;
const LOGIN_WINDOW = 15 * 60 * 1000;

const loginAttempts = new Map<string, LoginAttempt>();

function getClientIdentifier(request: NextRequest) {
  const forwardedFor = request.headers.get(
    "x-forwarded-for",
  );

  return (
    forwardedFor?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function isRateLimited(identifier: string) {
  const now = Date.now();
  const attempt = loginAttempts.get(identifier);

  if (!attempt) {
    return false;
  }

  if (attempt.resetAt <= now) {
    loginAttempts.delete(identifier);
    return false;
  }

  return attempt.count >= LOGIN_LIMIT;
}

function registerFailedAttempt(identifier: string) {
  const now = Date.now();
  const current = loginAttempts.get(identifier);

  if (!current || current.resetAt <= now) {
    loginAttempts.set(identifier, {
      count: 1,
      resetAt: now + LOGIN_WINDOW,
    });

    return;
  }

  loginAttempts.set(identifier, {
    ...current,
    count: current.count + 1,
  });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json(
      {
        message: "Ungültige Anfrage.",
      },
      {
        status: 403,
      },
    );
  }

  const clientIdentifier =
    getClientIdentifier(request);

  if (isRateLimited(clientIdentifier)) {
    return NextResponse.json(
      {
        message:
          "Zu viele Anmeldeversuche. Bitte warte einige Minuten.",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  let body: LoginBody;

  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return NextResponse.json(
      {
        message: "Ungültige Anfrage.",
      },
      {
        status: 400,
      },
    );
  }

  const username =
    typeof body.username === "string"
      ? body.username.trim().toLowerCase()
      : "";

  const password =
    typeof body.password === "string"
      ? body.password
      : "";

  const remember = body.remember === true;

  if (
    !username ||
    !password ||
    username.length > 50 ||
    password.length > 256
  ) {
    return NextResponse.json(
      {
        message:
          "Bitte gib deinen Benutzernamen und dein Passwort ein.",
      },
      {
        status: 400,
      },
    );
  }

  const expectedUsername =
    process.env.ADMIN_USERNAME
      ?.trim()
      .toLowerCase() ?? "";

  const passwordIsValid =
    await verifyAdminPassword(password);

  const usernameIsValid =
    expectedUsername.length > 0 &&
    username === expectedUsername;

  if (!usernameIsValid || !passwordIsValid) {
    registerFailedAttempt(clientIdentifier);

    return NextResponse.json(
      {
        message:
          "Benutzername oder Passwort ist nicht korrekt.",
      },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  try {
    const sessionToken = createAdminSession(
      username,
      remember,
    );

    loginAttempts.delete(clientIdentifier);

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      sessionToken,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: getAdminCookieMaxAge(remember),
      },
    );

    response.headers.set("Cache-Control", "no-store");

    return response;
  } catch {
    return NextResponse.json(
      {
        message:
          "Die Anmeldung konnte nicht verarbeitet werden.",
      },
      {
        status: 500,
      },
    );
  }
}