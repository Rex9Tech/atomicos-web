// src/modules/shared_atom/__tests__/SharedMarkdown.test.tsx

import { describe, expect, it } from "vitest";
import { SharedMarkdown } from "../components/SharedMarkdown";

describe("SharedMarkdown", () => {
  it("exports a function component and handles markdown content", () => {
    expect(typeof SharedMarkdown).toBe("function");
    const element = SharedMarkdown({
      content:
        "### Key Decisions\n\n- Approved **Q2** `release` target\n1. Notify *partner* team",
    });
    expect(element).toBeTruthy();
  });
});
