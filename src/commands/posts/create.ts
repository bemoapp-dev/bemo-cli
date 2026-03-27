import {Flags} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {postsApi} from '../../lib/client.js'
import {printDetail, printJson, success} from '../../lib/output.js'

// Creates a new post (draft or scheduled)
export default class PostsCreate extends BaseCommand {
  static override description = 'Create a new post'

  static override examples = [
    '<%= config.bin %> posts create --content "Hello world!" --account acc_123 --social-accounts sa_1,sa_2',
    '<%= config.bin %> posts create --content "Scheduled post" --account acc_123 --social-accounts sa_1 --schedule "2026-04-01T12:00:00Z"',
  ]

  static override flags = {
    ...BaseCommand.baseFlags,
    content: Flags.string({description: 'Post content', required: true}),
    account: Flags.string({description: 'Connected account ID', required: true}),
    'social-accounts': Flags.string({description: 'Comma-separated social account IDs', required: true}),
    schedule: Flags.string({description: 'Schedule time (ISO 8601)'}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(PostsCreate)

    const socialAccountIds = flags['social-accounts'].split(',').map((s) => s.trim())

    const response = await this.apiCall(() =>
      postsApi().createPost({
        createPostRequest: {
          connectedAccountId: flags.account,
          content: flags.content,
          socialAccountIds,
          scheduledFor: flags.schedule,
        },
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success('Post created')
    printDetail({
      ID: response.data?.id,
      Status: response.data?.status,
      'Scheduled For': response.data?.scheduledFor ?? 'Not scheduled (draft)',
    })
  }
}
