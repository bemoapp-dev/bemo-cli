import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {connectedAccountsApi} from '../../lib/client.js'
import {printJson, printTable} from '../../lib/output.js'

// Lists all connected accounts
export default class AccountsList extends BaseCommand {
  static override description = 'List connected accounts'

  static override flags = {
    ...BaseCommand.baseFlags,
    page: Flags.integer({description: 'Page number', default: 1}),
    limit: Flags.integer({description: 'Results per page', default: 20}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(AccountsList)

    const response = await this.apiCall(() =>
      connectedAccountsApi().listConnectedAccounts({
        page: flags.page,
        limit: flags.limit,
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    printTable(response.data as unknown as Record<string, unknown>[], {
      id: {header: 'ID', get: (row) => row.id as string},
      label: {header: 'Label', get: (row) => (row.label as string) || '—'},
      externalId: {header: 'External ID', get: (row) => row.externalId as string},
      createdAt: {header: 'Created', get: (row) => row.createdAt as string},
    })
  }
}
