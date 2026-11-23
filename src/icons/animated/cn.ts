/** Une clases CSS ignorando valores vacíos (sin dependencias extra). */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
