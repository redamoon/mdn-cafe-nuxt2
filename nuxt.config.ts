export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  telemetry: false,
  srcDir: '.',
  dir: {
    app: 'app',
    public: 'public',
  },
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint'],
  eslint: {
    config: {
      stylistic: false,
    },
  },
  app: {
    head: {
      title: process.env.npm_package_name || '',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: process.env.npm_package_description || '',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
  runtimeConfig: {
    apiKey: process.env.API_KEY || '',
    apiUrl: process.env.API_URL || '',
    public: {
      apiUrl: process.env.API_URL || '',
    },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      concurrency: 1,
      failOnError: false,
      routes: [
        '/',
        '/concept',
        '/shop',
        '/menu',
        '/information',
        '/information/detail',
      ],
    },
  },
  hooks: {
    async 'nitro:config'(nitroConfig) {
      const extraRoutes = await fetchInformationRoutes()
      nitroConfig.prerender ??= {}
      nitroConfig.prerender.routes ??= []
      nitroConfig.prerender.routes.push(...extraRoutes)
    },
  },
})

async function fetchInformationRoutes(): Promise<string[]> {
  const apiUrl = process.env.API_URL
  const apiKey = process.env.API_KEY
  if (!apiUrl || !apiKey) {
    return []
  }

  try {
    const res = await fetch(`${apiUrl}/information`, {
      headers: { 'X-API-KEY': apiKey },
    })
    if (!res.ok) {
      return []
    }
    const data = (await res.json()) as { contents?: Array<{ id: string }> }
    return (data.contents || []).map((item) => `/information/${item.id}`)
  } catch {
    return []
  }
}
