import { describe, expect, it } from "vitest";

import { bhiyaPrices } from "@/lib/bhiya-info";

describe("Bhiya published prices and cleaning payment split", () => {
  it("keeps drain unblocking from R350", () => {
    expect(bhiyaPrices.drainUnblockingFrom).toBe(350);
  });

  it("keeps grass cutting at R250 per yard", () => {
    expect(bhiyaPrices.grassCuttingPerYard).toBe(250);
  });

  it("keeps garden clean-up at R300 for a full job", () => {
    expect(bhiyaPrices.gardenCleanupFullJob).toBe(300);
  });

  it("keeps move-in and move-out cleaning from R1,000", () => {
    expect(bhiyaPrices.moveCleaningFrom).toBe(1000);
  });

  it("keeps wardrobe organisation at R200", () => {
    expect(bhiyaPrices.wardrobeOrganisation).toBe(200);
  });

  it("splits cleaning payment 50% to start and 50% after completion", () => {
    expect(bhiyaPrices.cleaningDepositBeforePercent).toBe(50);
    expect(bhiyaPrices.cleaningBalanceAfterPercent).toBe(50);
  });
});