
#!/bin/bash
set -e

# Go to the project root
cd "$(dirname "$0")/.."

# Stop the project
docker compose stop

echo "News Studio stopped successfully."
