import { describe, expect, it } from "vitest";

import { hashPassword, verifyPassword } from "@/lib/password";

describe("password helpers", () => {
  it("hashes a password and verifies the original value", async () => {
    const password = "password123";
    const passwordHash = await hashPassword(password);

    expect(passwordHash).not.toBe(password);
    await expect(verifyPassword(password, passwordHash)).resolves.toBe(true);
  });

  it("rejects an incorrect password", async () => {
    const passwordHash = await hashPassword("password123");

    await expect(verifyPassword("wrong-password", passwordHash)).resolves.toBe(false);
  });
});
