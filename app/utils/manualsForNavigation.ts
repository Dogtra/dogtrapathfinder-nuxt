export function manualsForNavigation<T extends { slug: string }>(manuals: T[], locale: string): T[] {
  return manuals.filter(manual => manual.slug !== 'compass-handheld-gps-connector')
}
