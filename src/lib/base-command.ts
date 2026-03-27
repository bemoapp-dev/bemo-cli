import {Command, Flags} from '@oclif/core'

// Base command that all commands extend. Provides shared flags and error handling.
export abstract class BaseCommand extends Command {
  static baseFlags = {
    json: Flags.boolean({description: 'Output as JSON', default: false}),
  }

  // Wraps API calls with consistent error handling
  protected async apiCall<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn()
    } catch (error: unknown) {
      if (error instanceof Response) {
        const body = await error.json().catch(() => ({}))
        this.error(
          `API error (${error.status}): ${(body as {error?: string}).error || error.statusText}`,
        )
      }

      if (error instanceof Error) {
        this.error(error.message)
      }

      this.error('An unexpected error occurred')
    }
  }
}
