export type IdentifierType = "PHONE" | "EMAIL" | "USERNAME";

export function normalizePhoneNumber(phone: string): string {
  let cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1);
  }
  return cleaned;
}

export function detectIdentifier(input: string): { type: IdentifierType; value: string } {
  const trimmed = input.trim();

  // 1. Cek apakah format Email
  if (trimmed.includes("@") && trimmed.includes(".")) {
    return { type: "EMAIL", value: trimmed.toLowerCase() };
  }

  // 2. Cek apakah format Nomor HP (dimulai dengan 08, +628, atau 628)
  const phonePattern = /^(\+?62|0)[0-9]{8,14}$/;
  const cleanDigits = trimmed.replace(/\s+/g, "");
  if (phonePattern.test(cleanDigits)) {
    return { type: "PHONE", value: normalizePhoneNumber(cleanDigits) };
  }

  // 3. Sisanya diperlakukan sebagai Username
  return { type: "USERNAME", value: trimmed.toLowerCase() };
}
