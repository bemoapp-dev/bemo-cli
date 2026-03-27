import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {apiKeysApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Revokes an API key
export default class ApiKeysRevoke extends BaseCommand {
  static override description = 'Revoke an API key'

  static override args = {
    id: Args.string({description: 'API key ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(ApiKeysRevoke)

    const response = await this.apiCall(() =>
      apiKeysApi().revokeApiKey({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`API key ${args.id} revoked.`)
  }
}
