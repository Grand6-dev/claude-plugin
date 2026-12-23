![Grand6 Claude Code plugin answering a question about a safe](.github/assets/banner.png)

# Grand6 for Claude Code

[![CI](https://github.com/Grand6-dev/claude-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/Grand6-dev/claude-plugin/actions/workflows/ci.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-222c36)](LICENSE)

Ask Claude about GTA 6 and get answers from data, not from memory. The plugin adds the [Grand6 MCP server](https://github.com/Grand6-dev/grand6-mcp) and three skills.

## Install

In Claude Code:

```
/plugin marketplace add Grand6-dev/claude-plugin
/plugin install grand6@grand6
```

## Skills

| Skill | Ask for example |
| --- | --- |
| `/grand6:safe-code` | What is the code of the laundry safe in Belville? |
| `/grand6:money-route` | I have an hour and I am in chapter 3. How do I make money alone? |
| `/grand6:grand6-api` | Build a page that lists all coupes with the Grand6 API |

Claude also picks them by itself when a question fits.

![A session with the plugin](.github/assets/session.png)

A real session with the plugin on 2026-12-23, shortened to the calls and the answer.

## Key

It works without a key for 60 tool calls an hour. For a limit of your own, set the variable `GRAND6_KEY` to [a free key](https://developers.grand6.dev/account/keys) before you start Claude Code.

## Privacy

The tool calls go to `api.grand6.dev` with the words Claude searches for. See the [privacy page](https://developers.grand6.dev/privacy).

## Work on it

```sh
node --test "test/*.test.mjs"
claude plugin validate .
```

## Licence

The code is under the [MIT licence](LICENSE). The data has its own licences: show "Data by Grand6" with a link to <https://grand6.dev> where people see it. The [licence page](https://developers.grand6.dev/licence) has the details.

Grand6 is a fan project. It is not connected to Rockstar Games or Take-Two Interactive.
