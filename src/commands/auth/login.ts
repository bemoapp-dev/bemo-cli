import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {setApiKey} from '../../lib/config.js'
import {success} from '../../lib/output.js'

// Stores the API key for future CLI usage
export default class AuthLogin extends BaseCommand {
  static override description = 'Authenticate with your Bemo API key'

  static override examples = [
    '<%= config.bin %> auth login --key bemo_xxxx',
  ]

  static override flags = {
    key: Flags.string({description: 'API key (bemo_xxxx)', required: true}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(AuthLogin)

    if (!flags.key.startsWith('bemo_')) {
      this.error('Invalid API key format. Keys should start with "bemo_".')
    }

    setApiKey(flags.key)
    success('API key saved. You can now use the Bemo CLI.')
  }
}
