# Project development guidelines
## Definition
- This is a CRUD site for recipes.
- Each new version should be reflected on the README file with the features documented.
- V1
  - The site provides one random recipe based on search filters. If the recipe is not what the client is looking for, the 
  - client can get another different recipe. 
  - If none of the recipes are good, the client can change the filters and start again.
  - The filters should be: ingredients, prep time, difficulty.
## Scope
-  The only committed project metadata is .idea/, which is IDE-specific.
## i18n
- The site and its data is in spanish language.
- The database table names and column names should be in english, so is the code, variables, functions, etc.
## Build and configuration instructions
### Stak
- The application will be depployed on Vercel
- Database should be PostgresSQL
- Image storage will be Cloudflare R2
- Redis will manage cache
- Resend will be the emailing app
### Preferred language/runtime:
  - Next.js/TypeScript: package.json with npm or pnpm.
### Environment management:
  - Use a .env file for secrets/configuration; never commit real secrets. Provide .env.example with placeholder values.
  - Pin tool versions via asdf or mise when reproducibility matters. Add .tool-versions or .mise.toml accordingly.
### Directory layout (baseline proposal):
  - src/ — application code (language-specific substructure).
  - tests/ — automated tests mirroring src/ structure.
  - scripts/ — automation scripts (lint, format, local tooling).
  - .junie/ — automation metadata (this file).
  - docs/ — additional documentation.
## Testing information
### General testing policy
  - Co-locate tests in tests/ wisa tests; bug fixes must include regression tests.
  - Tests must be hermetic: no reliance on network or system state unless explicitly marked and isolated.
### Node.js/TypeScript setup
  - Dependencies: vitest or jest; ts-node/ts-jest if TS.
  - Install:
    - npm init -y
    - npm i -D vitest
  - Running tests:
    - npx vitest run
  - Adding a new test:
    - Place files under tests/ or with .test.ts/.test.js suffix.
## Additional development information
### Code style and quality
  - Node: eslint + prettier; TypeScript strict mode enabled.
### Git and CI
  - Enforce pre-commit hooks for format/lint. Keep CI fast and deterministic. Cache dependencies.
  - Protect main branch; require tests and linters to pass before merge.
### Logging and observability
  - Normalize logging via a central module/package. Prefer structured logs (JSON) for services.
### Configuration and secrets
  - Never commit secrets. Use .env + secret manager in production. Provide .env.example with documentation for each variable.
### Common pitfalls for greenfield repos
  - Forgetting to pin tool versions leads to flaky CI. Add version managers early.
  - Mixing global and local environments causes “works on my machine” issues. Always use venv/node versions.
  - Tests relying on external network make runs flaky. Use mocks.

## Maintenance of this guidelines file
- Update this document whenever the project’s stack or tooling decisions change.
- Replace generic guidance with concrete, project-specific commands as soon as the first implementation lands (e.g., exact pytest plugins, exact npm scripts, Gradle tasks, CI job names).
