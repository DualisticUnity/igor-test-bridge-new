# igor-test-bridge

Tiny Railway-ready Node service for exposing Igor test bridge JSON files to WordPress.

## Endpoints
- `/summary.json`
- `/active-trades.json`
- `/ledger-status.json`
- `/health`

## Deploy
Deploy this folder as its own Railway service/repo.

## Notes
- This is the simple first version: static bundled JSON files.
- Later, this can be upgraded to refresh from canonical bridge exports automatically.
