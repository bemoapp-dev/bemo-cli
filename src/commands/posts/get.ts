import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {postsApi} from '../../lib/client.js'
import {printDetail, printJson} from '../../lib/output.js'

// Gets a single post by ID
export default class PostsGet extends BaseCommand {
  static override description = 'Get a post by ID'

  static override args = {
    id: Args.string({description: 'Post ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(PostsGet)

    const response = await this.apiCall(() =>
      postsApi().getPost({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    const post = response.data
    printDetail({
      ID: post?.id,
      Content: post?.content,
      Status: post?.status,
      'Connected Account': post?.connectedAccountId,
      'Scheduled For': post?.scheduledFor ?? '—',
      'Created At': post?.createdAt,
      'Updated At': post?.updatedAt,
    })
  }
}
