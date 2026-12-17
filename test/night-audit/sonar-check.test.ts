import { expect, test } from "vitest";
import { isScriptProtocol } from "../../src";

test("detects a javascript protocol", () => {
  expect(isScriptProtocol("javascript:")).toBe(true);
});
