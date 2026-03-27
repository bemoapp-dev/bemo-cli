import {
  Configuration,
  PostsApi,
  ConnectedAccountsApi,
  SocialAccountsApi,
  APIKeysApi,
  WebhooksApi,
  MediaApi,
} from 'bemo-sdk'

import {getApiKey, getBaseUrl} from './config.js'

// Creates a configured SDK instance using the stored API key
function createConfig(): Configuration {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error(
      'No API key configured. Run `bemo auth login` or set BEMO_API_KEY environment variable.',
    )
  }

  return new Configuration({
    basePath: getBaseUrl(),
    apiKey,
  })
}

export function postsApi(): PostsApi {
  return new PostsApi(createConfig())
}

export function connectedAccountsApi(): ConnectedAccountsApi {
  return new ConnectedAccountsApi(createConfig())
}

export function socialAccountsApi(): SocialAccountsApi {
  return new SocialAccountsApi(createConfig())
}

export function apiKeysApi(): APIKeysApi {
  return new APIKeysApi(createConfig())
}

export function webhooksApi(): WebhooksApi {
  return new WebhooksApi(createConfig())
}

export function mediaApi(): MediaApi {
  return new MediaApi(createConfig())
}
