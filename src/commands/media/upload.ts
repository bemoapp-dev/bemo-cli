import {Args} from '@oclif/core'
import {BaseCommand} from '../../lib/base-command.js'
import {mediaApi} from '../../lib/client.js'
import {printDetail, printJson, success} from '../../lib/output.js'
import {readFileSync} from 'node:fs'
import {basename} from 'node:path'

// Uploads a local media file to Bemo's storage
export default class MediaUpload extends BaseCommand {
  static override description = 'Upload a media file'

  static override examples = [
    '<%= config.bin %> media upload ./photo.jpg',
  ]

  static override args = {
    file: Args.string({description: 'Path to the media file', required: true}),
  }

  static override flags = {
    ...BaseCommand.baseFlags,
  }

  async run(): Promise<void> {
    const {args, flags} = await this.parse(MediaUpload)

    const fileBuffer = readFileSync(args.file)
    const fileName = basename(args.file)
    const blob = new Blob([fileBuffer])

    const response = await this.apiCall(() =>
      mediaApi().uploadMedia({
        file: blob as any,
      }),
    )

    if (flags.json) {
      printJson(response)
      return
    }

    success('Media uploaded')
    printDetail({
      URL: response.data?.url,
      Type: response.data?.type,
    })
  }
}
