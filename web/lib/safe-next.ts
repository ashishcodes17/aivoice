/** Where to go after signing in. Only dashboard paths on this site, so a link cannot send people elsewhere. */
export function safeNext(value: string | null | undefined): string {
  return value && /^\/dashboard(?:[/?#]|$)/.test(value) ? value : "/dashboard";
}
