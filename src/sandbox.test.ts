import { describe, expect, it } from "vitest";
import { greet } from "./sandbox.js";

describe("greet", () => {
  it("returns a greeting for the given name", () => {
    expect(greet("sandbox")).toBe("Hello, sandbox!");
  });
});
