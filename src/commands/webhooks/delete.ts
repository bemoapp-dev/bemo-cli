import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {webhooksApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Deletes a webhook
export default class WebhooksDelete extends BaseCommand {
  static override description = 'Delete a webhook'

  static override args = {
    id: Args.string({description: 'Webhook ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(WebhooksDelete)

    const response = await this.apiCall(() =>
      webhooksApi().deleteWebhook({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`Webhook ${args.id} deleted.`)
  }
}
