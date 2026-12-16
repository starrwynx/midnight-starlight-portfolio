import { describe, expect, it } from "vitest";
import { validateContact } from "@/lib/contact-form";

describe("validateContact", () => {
  it("warns about every field that is left empty", () => {
    const errors = validateContact({ name: "  ", email: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("warns about a malformed email", () => {
    const errors = validateContact({ name: "Ali", email: "ali@", message: "Salom" });
    expect(Object.keys(errors)).toEqual(["email"]);
  });

  it("accepts a fully filled form", () => {
    expect(validateContact({ name: "Ali", email: "ali@example.com", message: "Salom" })).toEqual({});
  });
});
