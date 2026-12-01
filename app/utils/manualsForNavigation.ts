export function manualsForNavigation<T extends { slug: string }>(manuals: T[], locale: string): T[] {
  if (locale !== 'en') {
    return manuals
  }

  return manuals.filter(manual => manual.slug !== 'compass-handheld-gps-connector')
}
