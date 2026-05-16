import { describe, expect, it } from "vitest";

import { loginSchema, registerSchema } from "@/lib/validations/auth";

describe("auth validation", () => {
  it("normalizes email casing for registration", () => {
    const result = registerSchema.parse({
      name: "John Doe",
      email: "John.Doe@Example.com",
      password: "password123",
    });

    expect(result.email).toBe("john.doe@example.com");
  });

  it("rejects short registration passwords", () => {
    const result = registerSchema.safeParse({
      name: "John Doe",
      email: "john@example.com",
      password: "short",
    });

    expect(result.success).toBe(false);
  });

  it("requires a password for login", () => {
    const result = loginSchema.safeParse({
      email: "john@example.com",
      password: "",
    });

    expect(result.success).toBe(false);
  });
});
