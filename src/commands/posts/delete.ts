import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {postsApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Deletes a post by ID
export default class PostsDelete extends BaseCommand {
  static override description = 'Delete a post'

  static override args = {
    id: Args.string({description: 'Post ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(PostsDelete)

    const response = await this.apiCall(() =>
      postsApi().deletePost({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`Post ${args.id} deleted.`)
  }
}
