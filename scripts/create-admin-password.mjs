import {
  pbkdf2Sync,
  randomBytes,
} from "node:crypto";

const PBKDF2_ITERATIONS = 600_000;
const PASSWORD_HASH_LENGTH = 32;

const password = process.argv[2];

if (!password || password.length < 12) {
  console.error(
    'Bitte ein Passwort mit mindestens 12 Zeichen angeben:\nnode scripts/create-admin-password.mjs "admin123"',
  );

  process.exit(1);
}

const salt = randomBytes(16);

const passwordHash = pbkdf2Sync(
  password,
  salt,
  PBKDF2_ITERATIONS,
  PASSWORD_HASH_LENGTH,
  "sha256",
);

const sessionSecret = randomBytes(48);

console.log("\nDiese Werte in .env.local einfügen:\n");

console.log(
  `ADMIN_PASSWORD_SALT=${salt.toString("base64url")}`,
);

console.log(
  `ADMIN_PASSWORD_HASH=${passwordHash.toString("base64url")}`,
);

console.log(
  `ADMIN_SESSION_SECRET=${sessionSecret.toString("base64url")}`,
);

console.log(
  "\nDas Klartext-Passwort wird nicht gespeichert.\n",
);