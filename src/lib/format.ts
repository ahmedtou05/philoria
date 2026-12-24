export function number(value: number) {
  return new Intl.NumberFormat("ar-u-nu-latn", { useGrouping: false }).format(value);
}

export function normalizeArabic(value: string) {
  return value
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/gu, "")
    .replace(/[أإآٱ]/gu, "ا")
    .replace(/ى/gu, "ي")
    .replace(/ؤ/gu, "و")
    .replace(/ئ/gu, "ي")
    .replace(/[٠-٩]/gu, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/\s+/gu, " ")
    .trim()
    .toLowerCase();
}
