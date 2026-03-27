import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {apiKeysApi} from '../../lib/client.js'
import {printDetail, printJson, success} from '../../lib/output.js'
import chalk from 'chalk'

// Creates a new API key. The key value is only shown once.
export default class ApiKeysCreate extends BaseCommand {
  static override description = 'Create a new API key'

  static override flags = {
    ...BaseCommand.baseFlags,
    name: Flags.string({description: 'Key name', required: true}),
    scopes: Flags.string({description: 'Comma-separated scopes (read,write,admin)', default: 'read,write'}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(ApiKeysCreate)

    const scopes = flags.scopes.split(',').map((s) => s.trim()) as any[]

    const response = await this.apiCall(() =>
      apiKeysApi().createApiKey({
        createApiKeyRequest: {
          name: flags.name,
          scopes,
        },
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success('API key created')
    printDetail({
      ID: response.data?.id,
      Name: response.data?.name,
      Key: response.data?.key,
    })
    console.log(chalk.yellow('\n  Save this key now. It will not be shown again.'))
  }
}
