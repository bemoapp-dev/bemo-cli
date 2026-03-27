import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {postsApi} from '../../lib/client.js'
import {printJson, printTable} from '../../lib/output.js'
import type {Post} from 'bemo-sdk'

// Lists posts with optional filters for status and connected account
export default class PostsList extends BaseCommand {
  static override description = 'List posts'

  static override examples = [
    '<%= config.bin %> posts list',
    '<%= config.bin %> posts list --status scheduled',
    '<%= config.bin %> posts list --json',
  ]

  static override flags = {
    ...BaseCommand.baseFlags,
    status: Flags.string({description: 'Filter by status', options: ['draft', 'scheduled', 'publishing', 'published', 'partial', 'failed']}),
    'connected-account-id': Flags.string({description: 'Filter by connected account'}),
    page: Flags.integer({description: 'Page number', default: 1}),
    limit: Flags.integer({description: 'Results per page', default: 20}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(PostsList)

    const response = await this.apiCall(() =>
      postsApi().listPosts({
        page: flags.page,
        limit: flags.limit,
        status: flags.status as any,
        connectedAccountId: flags['connected-account-id'],
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    printTable(response.data as unknown as Record<string, unknown>[], {
      id: {header: 'ID', get: (row) => row.id as string},
      content: {header: 'Content', get: (row) => ((row.content as string) || '').slice(0, 50)},
      status: {header: 'Status', get: (row) => row.status as string},
      scheduledFor: {header: 'Scheduled For', get: (row) => (row.scheduledFor as string) || '—'},
      createdAt: {header: 'Created', get: (row) => row.createdAt as string},
    })
  }
}
