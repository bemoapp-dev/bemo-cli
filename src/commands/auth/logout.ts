import {BaseCommand} from '../../lib/base-command.js'
import {clearConfig} from '../../lib/config.js'
import {success} from '../../lib/output.js'

// Removes stored credentials
export default class AuthLogout extends BaseCommand {
  static override description = 'Remove stored API key'

  async run(): Promise<void> {
    clearConfig()
    success('Logged out. API key removed.')
  }
}
