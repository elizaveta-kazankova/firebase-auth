export function getErrorCode(error?: Error): string {
  return (error as { code?: string } | undefined)?.code ?? '';
}