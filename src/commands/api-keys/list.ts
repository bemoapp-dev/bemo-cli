import {BaseCommand} from '../../lib/base-command.js'
import {apiKeysApi} from '../../lib/client.js'
import {printJson, printTable} from '../../lib/output.js'

// Lists all API keys for the current user
export default class ApiKeysList extends BaseCommand {
  static override description = 'List API keys'

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(ApiKeysList)

    const response = await this.apiCall(() => apiKeysApi().listApiKeys())

    if (flags.json) {
      printJson(response)
      return
    }

    printTable(response.data as unknown as Record<string, unknown>[], {
      id: {header: 'ID', get: (row) => row.id as string},
      name: {header: 'Name', get: (row) => row.name as string},
      scopes: {header: 'Scopes', get: (row) => ((row.scopes as string[]) || []).join(', ')},
      createdAt: {header: 'Created', get: (row) => row.createdAt as string},
    })
  }
}
