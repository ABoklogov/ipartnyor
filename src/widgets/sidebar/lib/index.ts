export function isActive(
  routeName: string | symbol | null | undefined,
  name: string,
): boolean {
  return routeName === name
}
