export function capitalizeFirst(str: string): string {
  const normalizedStr: string = str?.trim();

  if (!normalizedStr) return str;

  return normalizedStr[0].toUpperCase() + normalizedStr.slice(1);
}
