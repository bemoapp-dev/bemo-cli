import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {connectedAccountsApi} from '../../lib/client.js'
import {printDetail, printJson, printTable} from '../../lib/output.js'

// Gets a connected account with its social accounts
export default class AccountsGet extends BaseCommand {
  static override description = 'Get a connected account with social accounts'

  static override args = {
    id: Args.string({description: 'Connected account ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(AccountsGet)

    const response = await this.apiCall(() =>
      connectedAccountsApi().getConnectedAccount({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    const account = response.data
    printDetail({
      ID: account?.id,
      Label: account?.label ?? '—',
      'External ID': account?.externalId,
      'Created At': account?.createdAt,
    })

    const socials = (account as any)?.socialAccounts
    if (socials?.length) {
      console.log('\nSocial Accounts:')
      printTable(socials, {
        id: {header: 'ID', get: (row: any) => row.id},
        platform: {header: 'Platform', get: (row: any) => row.platform},
        username: {header: 'Username', get: (row: any) => row.platformUsername || '—'},
        active: {header: 'Active', get: (row: any) => row.isActive ? 'Yes' : 'No'},
      })
    }
  }
}
