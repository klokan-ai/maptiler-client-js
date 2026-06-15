# Instructions for AI Agents and Automated Tasks

This repository is the MapTiler Client JS, a TypeScript wrapper to MapTiler Cloud API.

When working on this repository, please observe the following guidelines and instructions:

## Dependency Installation
Before making any changes or running commands, ensure dependencies are installed:
```bash
npm install
```

## Testing
Always run the test suite to ensure that your changes do not introduce any regressions. The project uses Vitest.
```bash
# Run tests in production mode (single run)
npm run test:prod

# Alternatively, in development mode (watch)
npm run test:dev
```

## Linting and Code Formatting
Ensure that your code modifications pass the existing linting and formatting rules. The codebase relies on Prettier and ESLint.

To check code format:
```bash
npm run format
```
To fix code format issues:
```bash
npm run format:fix
```

To check for linting errors:
```bash
npm run lint
```
To fix linting errors:
```bash
npm run lint:fix
```

## Building the Project
The project uses Rollup for building the package.
```bash
npm run build
```

## Documentation
When making changes to public API features, generate documentation. This project uses Typedoc.
```bash
npm run doc
```

## Best Practices
- Never commit broken code. Make sure `npm run build` and `npm run test:prod` pass successfully.
- For AI agents working with this codebase: Prioritize reading source files correctly and check `package.json` for any script changes over time.
- All code changes should maintain the high standard of TypeScript type safety already present in the codebase.
