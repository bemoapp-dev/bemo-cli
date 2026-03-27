import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {postsApi} from '../../lib/client.js'
import {printJson, success} from '../../lib/output.js'

// Publishes a post immediately
export default class PostsPublish extends BaseCommand {
  static override description = 'Publish a post immediately'

  static override args = {
    id: Args.string({description: 'Post ID', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(PostsPublish)

    const response = await this.apiCall(() =>
      postsApi().publishPost({id: args.id}),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success(`Post ${args.id} published.`)
  }
}
