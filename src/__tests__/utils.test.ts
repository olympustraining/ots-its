import { describe, it, expect } from "vitest";
import { cn, formatRupiah } from "@/lib/utils";

describe("Utils Library", () => {
  describe("formatRupiah", () => {
    it("harus memformat angka menjadi format mata uang Rupiah tanpa desimal", () => {
      const formatted = formatRupiah(150000);
      expect(formatted).toContain("150.000");
      expect(formatted).toContain("Rp");
    });

    it("harus memformat angka 0 dengan benar", () => {
      const formatted = formatRupiah(0);
      expect(formatted).toContain("0");
      expect(formatted).toContain("Rp");
    });
  });

  describe("cn (Classnames Merger)", () => {
    it("harus menggabungkan string class biasa", () => {
      expect(cn("text-white", "bg-black")).toBe("text-white bg-black");
    });

    it("harus menyelesaikan konflik Tailwind dengan aturan terakhir menang", () => {
      expect(cn("p-2", "p-4")).toBe("p-4");
      expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
    });

    it("harus mengabaikan nilai falsy", () => {
      expect(cn("base-class", false && "hidden", undefined, null)).toBe("base-class");
    });
  });
});
