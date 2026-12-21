import { describe, expect, it } from "vitest";
import { listenerTotal } from "@/lib/fees";

describe("listener registration total", () => {
  it("adds 5.8% bank charges to the physical fee of $254", () => {
    expect(listenerTotal("physical")).toEqual({ fee: 254, bank: 14.73, total: 268.73 });
  });
  it("uses the $167 fee for virtual participation", () => {
    expect(listenerTotal("virtual")).toEqual({ fee: 167, bank: 9.69, total: 176.69 });
  });
});
