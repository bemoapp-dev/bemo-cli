import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {connectedAccountsApi} from '../../lib/client.js'
import {printDetail, printJson, success} from '../../lib/output.js'

// Creates a new connected account
export default class AccountsCreate extends BaseCommand {
  static override description = 'Create a connected account'

  static override flags = {
    ...BaseCommand.baseFlags,
    'external-id': Flags.string({description: 'External ID for this account', required: true}),
    label: Flags.string({description: 'Optional label'}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(AccountsCreate)

    const response = await this.apiCall(() =>
      connectedAccountsApi().createConnectedAccount({
        createConnectedAccountRequest: {
          externalId: flags['external-id'],
          label: flags.label,
        },
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success('Connected account created')
    printDetail({
      ID: response.data?.id,
      'External ID': response.data?.externalId,
      Label: response.data?.label ?? '—',
    })
  }
}
