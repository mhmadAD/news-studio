
#!/bin/bash
set -e

# Go to the project root
cd "$(dirname "$0")/.."

# Start the project
docker compose up -d

echo "News Studio started successfully."
