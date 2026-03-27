import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {connectedAccountsApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Deletes a connected account and deactivates its social accounts
export default class AccountsDelete extends BaseCommand {
  static override description = 'Delete a connected account'

  static override args = {
    id: Args.string({description: 'Connected account ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(AccountsDelete)

    const response = await this.apiCall(() =>
      connectedAccountsApi().deleteConnectedAccount({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`Connected account ${args.id} deleted.`)
  }
}
