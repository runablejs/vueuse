import { describe, expect, it } from "vitest";

import module from "../runable.config.js";
import * as globals from "../app/globals/vueuse.js";

describe("Runable VueUse module", () => {
  it("declares its package name", () => {
    expect(module.meta?.name).toBe("@runablejs/vueuse");
  });

  it("exposes VueUse core through Runable globals", () => {
    expect(globals.useMouse).toBeTypeOf("function");
    expect(globals.useLocalStorage).toBeTypeOf("function");
    expect(globals.createSharedComposable).toBeTypeOf("function");
  });
});
