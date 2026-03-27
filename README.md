# Bemo CLI

Schedule and manage social media posts across multiple platforms from the terminal. Built for developers and AI agents.

## Setup

```bash
npm install -g @bemoapp-dev/cli
```

### Authenticate

```bash
bemo auth login --key bemo_your_api_key
```

Or set the environment variable:

```bash
export BEMO_API_KEY=bemo_your_api_key
```

### Verify

```bash
bemo auth status
```

## Commands

### Authentication

| Command | Description |
|---------|-------------|
| `bemo auth login --key <key>` | Save API key |
| `bemo auth logout` | Remove stored credentials |
| `bemo auth status` | Show current auth status |

### Posts

| Command | Description |
|---------|-------------|
| `bemo posts list` | List posts |
| `bemo posts create` | Create a new post |
| `bemo posts get <id>` | Get post details |
| `bemo posts delete <id>` | Delete a post |
| `bemo posts publish <id>` | Publish a post immediately |

### Connected Accounts

| Command | Description |
|---------|-------------|
| `bemo accounts list` | List connected accounts |
| `bemo accounts get <id>` | Get account with social accounts |
| `bemo accounts create` | Create a connected account |
| `bemo accounts delete <id>` | Delete a connected account |

### Social Accounts

| Command | Description |
|---------|-------------|
| `bemo social-accounts list` | List social accounts |
| `bemo social-accounts disconnect <id>` | Disconnect a social account |

### API Keys

| Command | Description |
|---------|-------------|
| `bemo api-keys list` | List API keys |
| `bemo api-keys create` | Create a new API key |
| `bemo api-keys revoke <id>` | Revoke an API key |

### Webhooks

| Command | Description |
|---------|-------------|
| `bemo webhooks list` | List webhooks |
| `bemo webhooks create` | Create a webhook |
| `bemo webhooks delete <id>` | Delete a webhook |

### Media

| Command | Description |
|---------|-------------|
| `bemo media upload <file>` | Upload a media file |

## Global Flags

| Flag | Description |
|------|-------------|
| `--json` | Output as JSON |
| `--help` | Show help |

## Configuration

Settings stored in `~/.config/bemo/config.json`. Environment variables override stored config:

| Variable | Description |
|----------|-------------|
| `BEMO_API_KEY` | API key |
| `BEMO_BASE_URL` | Custom API endpoint |

## Auto-Update

The CLI auto-updates via `@oclif/plugin-update`. Run `bemo update` to manually check for updates.
