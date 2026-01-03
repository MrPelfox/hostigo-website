/**
 * useTheme Composable
 * Theme management with dark/light mode support
 * Persists preference to localStorage
 */

type Theme = 'dark' | 'light' | 'system'

export const useTheme = () => {
  const theme = useState<Theme>('theme', () => 'dark')
  const resolvedTheme = useState<'dark' | 'light'>('resolvedTheme', () => 'dark')

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    
    if (import.meta.client) {
      localStorage.setItem('theme', newTheme)
      applyTheme(newTheme)
    }
  }

  const applyTheme = (currentTheme: Theme) => {
    if (!import.meta.client) return

    const root = document.documentElement
    
    if (currentTheme === 'system') {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      resolvedTheme.value = systemDark ? 'dark' : 'light'
    } else {
      resolvedTheme.value = currentTheme
    }

    root.classList.remove('light', 'dark')
    root.classList.add(resolvedTheme.value)
  }

  const toggleTheme = () => {
    const newTheme = resolvedTheme.value === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }

  // Initialize on client
  onMounted(() => {
    const stored = localStorage.getItem('theme') as Theme | null
    if (stored) {
      theme.value = stored
    }
    applyTheme(theme.value)

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (theme.value === 'system') {
        resolvedTheme.value = e.matches ? 'dark' : 'light'
        applyTheme('system')
      }
    })
  })

  return {
    theme: readonly(theme),
    resolvedTheme: readonly(resolvedTheme),
    setTheme,
    toggleTheme,
    isDark: computed(() => resolvedTheme.value === 'dark'),
  }
}
