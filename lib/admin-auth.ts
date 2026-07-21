import {
  createHmac,
  pbkdf2,
  timingSafeEqual,
} from "node:crypto";

export const ADMIN_SESSION_COOKIE = "glow_admin_session";

const PBKDF2_ITERATIONS = 600_000;
const PASSWORD_HASH_LENGTH = 32;

const DEFAULT_SESSION_DURATION = 60 * 60 * 8;
const REMEMBER_SESSION_DURATION = 60 * 60 * 24 * 30;

type AdminSessionPayload = {
  sub: "admin";
  username: string;
  issuedAt: number;
  expiresAt: number;
};

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET fehlt oder ist zu kurz.",
    );
  }

  return secret;
}

function getSessionDuration(remember: boolean) {
  return remember
    ? REMEMBER_SESSION_DURATION
    : DEFAULT_SESSION_DURATION;
}

function derivePasswordHash(
  password: string,
  salt: Buffer,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    pbkdf2(
      password,
      salt,
      PBKDF2_ITERATIONS,
      PASSWORD_HASH_LENGTH,
      "sha256",
      (error, derivedKey) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(derivedKey);
      },
    );
  });
}

export async function verifyAdminPassword(
  password: string,
) {
  const saltValue = process.env.ADMIN_PASSWORD_SALT;
  const hashValue = process.env.ADMIN_PASSWORD_HASH;

  if (!saltValue || !hashValue) {
    return false;
  }

  try {
    const salt = Buffer.from(saltValue, "base64url");

    const expectedHash = Buffer.from(
      hashValue,
      "base64url",
    );

    const actualHash = await derivePasswordHash(
      password,
      salt,
    );

    if (actualHash.length !== expectedHash.length) {
      return false;
    }

    return timingSafeEqual(actualHash, expectedHash);
  } catch {
    return false;
  }
}

export function createAdminSession(
  username: string,
  remember: boolean,
) {
  const now = Math.floor(Date.now() / 1000);
  const duration = getSessionDuration(remember);

  const payload: AdminSessionPayload = {
    sub: "admin",
    username,
    issuedAt: now,
    expiresAt: now + duration,
  };

  const encodedPayload = Buffer.from(
    JSON.stringify(payload),
  ).toString("base64url");

  const signature = createHmac(
    "sha256",
    getSessionSecret(),
  )
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSession(
  token: string | undefined,
): AdminSessionPayload | null {
  if (!token) {
    return null;
  }

  try {
    const [encodedPayload, suppliedSignature] =
      token.split(".");

    if (!encodedPayload || !suppliedSignature) {
      return null;
    }

    const expectedSignature = createHmac(
      "sha256",
      getSessionSecret(),
    )
      .update(encodedPayload)
      .digest();

    const receivedSignature = Buffer.from(
      suppliedSignature,
      "base64url",
    );

    if (
      receivedSignature.length !== expectedSignature.length
    ) {
      return null;
    }

    if (
      !timingSafeEqual(
        receivedSignature,
        expectedSignature,
      )
    ) {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(
        encodedPayload,
        "base64url",
      ).toString("utf8"),
    ) as Partial<AdminSessionPayload>;

    const now = Math.floor(Date.now() / 1000);

    if (
      payload.sub !== "admin" ||
      typeof payload.username !== "string" ||
      typeof payload.expiresAt !== "number" ||
      payload.expiresAt <= now
    ) {
      return null;
    }

    return payload as AdminSessionPayload;
  } catch {
    return null;
  }
}

export function getAdminCookieMaxAge(
  remember: boolean,
) {
  return getSessionDuration(remember);
}