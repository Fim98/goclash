# goclash

A desktop and cross-platform application built with [MyGo](https://github.com/egoist/mygo), Go, TypeScript, and Vite.

## Development

```bash
bun install
bun run dev
```

## Scripts

| Command                | Description                                                         |
| ---------------------- | ------------------------------------------------------------------- |
| `bun run dev`          | Run the MyGo desktop app in development mode                        |
| `bun run build`        | Build the production application                                    |
| `bun run generate`     | Generate TypeScript bindings (`src/mygo.ts`) from Go                |
| `bun run format`       | Format frontend/config files with `oxfmt` and Go files with `gofmt` |
| `bun run format:check` | Check formatting without writing                                    |
| `bun run lint`         | Lint with `oxlint` and `go vet`                                     |
| `bun run lint:fix`     | Auto-fix lint issues with `oxlint`                                  |
| `bun run typecheck`    | Run TypeScript type checking (`tsc --noEmit`)                       |
| `bun run check`        | Run all checks (`oxfmt`, `oxlint`, TypeScript, `gofmt`, `go vet`)   |

## Tooling & Commit Convention

- **Formatting & Linting**: [oxfmt](https://oxc.rs/docs/guide/usage/formatter) (`.oxfmtrc.json`), [oxlint](https://oxc.rs/docs/guide/usage/linter) (`.oxlintrc.json`), `gofmt` / `go vet`, and `.editorconfig`.
- **Git Hooks**: Managed by [Lefthook](https://lefthook.dev/) (`lefthook.yml`), installed automatically via `bun install`:
  - `pre-commit`: runs `oxfmt`, `oxlint`, `gofmt`, and `go vet` on staged files.
  - `commit-msg`: validates commit messages with `commitlint`.
- **Commit Messages**: Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
  - Example: `feat: add proxy group selector`
