export function useMicroCMS() {
  const config = useRuntimeConfig()

  async function get(path) {
    if (!config.apiUrl || !config.apiKey) {
      return null
    }

    return await $fetch(`${config.apiUrl}${path}`, {
      headers: { 'X-API-KEY': config.apiKey },
    })
  }

  return { get }
}
