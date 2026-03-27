import {BaseCommand} from '../../lib/base-command.js'
import {getApiKey, getBaseUrl} from '../../lib/config.js'
import {printDetail} from '../../lib/output.js'
import chalk from 'chalk'

// Shows current authentication status
export default class AuthStatus extends BaseCommand {
  static override description = 'Show current authentication status'

  async run(): Promise<void> {
    const apiKey = getApiKey()
    const baseUrl = getBaseUrl()

    if (!apiKey) {
      console.log(chalk.yellow('Not authenticated. Run `bemo auth login` to get started.'))
      return
    }

    // Mask the API key, show only last 4 characters
    const masked = 'bemo_' + '•'.repeat(16) + apiKey.slice(-4)

    printDetail({
      'API Key': masked,
      'Base URL': baseUrl,
      'Source': process.env.BEMO_API_KEY ? 'BEMO_API_KEY env var' : 'Stored config',
    })
  }
}
