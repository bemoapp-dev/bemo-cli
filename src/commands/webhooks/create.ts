import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {webhooksApi} from '../../lib/client.js'
import {printDetail, printJson, success} from '../../lib/output.js'
import chalk from 'chalk'

// Creates a new webhook. The HMAC secret is only shown once.
export default class WebhooksCreate extends BaseCommand {
  static override description = 'Create a webhook'

  static override flags = {
    ...BaseCommand.baseFlags,
    url: Flags.string({description: 'Webhook URL', required: true}),
    events: Flags.string({description: 'Comma-separated events (post.published, post.failed, etc.)', required: true}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(WebhooksCreate)

    const events = flags.events.split(',').map((s) => s.trim()) as any[]

    const response = await this.apiCall(() =>
      webhooksApi().createWebhook({
        createWebhookRequest: {
          url: flags.url,
          events,
        },
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success('Webhook created')
    printDetail({
      ID: response.data?.id,
      URL: response.data?.url,
      Secret: response.data?.secret,
    })
    console.log(chalk.yellow('\n  Save the signing secret now. It will not be shown again.'))
  }
}
