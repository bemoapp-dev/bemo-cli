import Conf from 'conf'

// Persistent config stored in ~/.config/bemo/config.json
const config = new Conf({
  projectName: 'bemo',
  schema: {
    apiKey: {
      type: 'string',
      default: '',
    },
    baseUrl: {
      type: 'string',
      default: 'https://api.bemo.dev',
    },
  },
})

export function getApiKey(): string {
  // Environment variable takes precedence over stored config
  return process.env.BEMO_API_KEY || (config.get('apiKey') as string)
}

export function setApiKey(key: string): void {
  config.set('apiKey', key)
}

export function getBaseUrl(): string {
  return process.env.BEMO_BASE_URL || (config.get('baseUrl') as string)
}

export function setBaseUrl(url: string): void {
  config.set('baseUrl', url)
}

export function clearConfig(): void {
  config.clear()
}
