const svgModules = import.meta.glob('@/assets/svg/*.svg', { query: '?raw', eager: true, import: 'default' }) as Record<string, string>

const icons: Record<string, string> = {}

for (const [path, svg] of Object.entries(svgModules)) {
  const fileName = path.split('/').pop()!.replace('.svg', '')
  const camelCase = fileName.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())

  icons[fileName] = svg
  icons[camelCase] = svg
}

export const techIcons = icons
