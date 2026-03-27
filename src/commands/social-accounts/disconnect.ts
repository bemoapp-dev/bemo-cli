import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {socialAccountsApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Disconnects a social account
export default class SocialAccountsDisconnect extends BaseCommand {
  static override description = 'Disconnect a social account'

  static override args = {
    id: Args.string({description: 'Social account ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(SocialAccountsDisconnect)

    const response = await this.apiCall(() =>
      socialAccountsApi().disconnectSocialAccount({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`Social account ${args.id} disconnected.`)
  }
}
