import {BaseCommand} from '../../lib/base-command.js'
import {webhooksApi} from '../../lib/client.js'
import {printJson, printTable} from '../../lib/output.js'

// Lists all webhooks
export default class WebhooksList extends BaseCommand {
  static override description = 'List webhooks'

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(WebhooksList)

    const response = await this.apiCall(() => webhooksApi().listWebhooks())

    if (flags.json) {
      printJson(response)
      return
    }

    printTable(response.data as unknown as Record<string, unknown>[], {
      id: {header: 'ID', get: (row) => row.id as string},
      url: {header: 'URL', get: (row) => row.url as string},
      events: {header: 'Events', get: (row) => ((row.events as string[]) || []).join(', ')},
      createdAt: {header: 'Created', get: (row) => row.createdAt as string},
    })
  }
}
