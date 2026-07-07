export function formatEnrollmentPreview(prefixo: string, ano: string, sequencia: number) {
  return `${prefixo}-${ano}-${String(sequencia).padStart(4, '0')}`
}
