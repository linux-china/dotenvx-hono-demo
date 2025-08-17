Hono.js demo with Dotenvx
========================================

# Get Started

- Install [dotenvx-rs CLI](https://github.com/linux-china/dotenvx-rs)
- Use WebStorm to open the project, and install `dotenvx` plugin.
- Create a `.env` file in the root directory from `New` -> `Dotenvx File..` menu
- Press  `⌘N` on Mac, `Alt+Insert` on Windows/Linux to popup `Generate` menu and insert a `ADMIN` variable.
- Run the deno by `npm `

# npm with dotenvx

- `"dev": "eval $(dotenvx decrypt -f .env --stdout --format shell); tsx watch src/index.ts"`: Debugger friendly
- `dotenvx run -- node dist/index.js`: Production ready

# Run Configuration

You can add `Dotenvx` support Node.js in `Run Configuration` in WebStorm by following these steps:

- Create Node.js run configuration
- Enable `Dotenvx` support
- Run the configuration

# References

- [Hono.js](https://hono.dev/)
