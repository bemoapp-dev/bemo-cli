import {ux} from '@oclif/core'
import chalk from 'chalk'

// Formats and prints JSON data as a table or raw JSON
export function printTable<T extends Record<string, unknown>>(
  data: T[],
  columns: Record<string, {header: string; get: (row: T) => string}>,
): void {
  if (data.length === 0) {
    console.log(chalk.dim('No results found.'))
    return
  }

  ux.table(
    data,
    Object.fromEntries(
      Object.entries(columns).map(([key, val]) => [
        key,
        {header: val.header, get: val.get},
      ]),
    ),
  )
}

// Prints a single resource as key-value pairs
export function printDetail(fields: Record<string, string | undefined | null>): void {
  const maxKeyLen = Math.max(...Object.keys(fields).map((k) => k.length))
  for (const [key, value] of Object.entries(fields)) {
    const label = chalk.bold(key.padEnd(maxKeyLen))
    console.log(`  ${label}  ${value ?? chalk.dim('—')}`)
  }
}

// Prints JSON output (for --json flag)
export function printJson(data: unknown): void {
  console.log(JSON.stringify(data, null, 2))
}

// Prints a success message
export function success(msg: string): void {
  console.log(chalk.green('✓') + ' ' + msg)
}

// Prints an error message
export function error(msg: string): void {
  console.log(chalk.red('✗') + ' ' + msg)
}
