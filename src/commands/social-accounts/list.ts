import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {socialAccountsApi} from '../../lib/client.js'
import {printJson, printTable} from '../../lib/output.js'

// Lists social accounts, optionally filtered by connected account
export default class SocialAccountsList extends BaseCommand {
  static override description = 'List social accounts'

  static override flags = {
    ...BaseCommand.baseFlags,
    'connected-account-id': Flags.string({description: 'Filter by connected account'}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(SocialAccountsList)

    const response = await this.apiCall(() =>
      socialAccountsApi().listSocialAccounts({
        connectedAccountId: flags['connected-account-id'],
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    printTable(response.data as unknown as Record<string, unknown>[], {
      id: {header: 'ID', get: (row) => row.id as string},
      platform: {header: 'Platform', get: (row) => row.platform as string},
      username: {header: 'Username', get: (row) => (row.platformUsername as string) || '—'},
      active: {header: 'Active', get: (row) => (row.isActive as boolean) ? 'Yes' : 'No'},
    })
  }
}
