
#!/bin/bash
set -e

# Go to the project root
cd "$(dirname "$0")/.."

# Check if a service name was provided
if [ -z "$1" ]; then
    echo "Usage: ./scripts/logs.sh <service>"
    exit 1
fi

# Follow the logs of the selected service
docker compose logs -f "$1"
