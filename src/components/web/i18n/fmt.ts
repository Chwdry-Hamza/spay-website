/** Fills `{name}` placeholders: `fmt("{n} min read", { n: 6 })` → "6 min read". */
export function fmt(str: string, vars: Record<string, string | number>): string {
  return str.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
