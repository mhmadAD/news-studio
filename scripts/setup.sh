
#!/bin/bash
set -e

# Go to the project root
cd "$(dirname "$0")/.."

# Check if Docker is installed
if ! command -v docker > /dev/null 2>&1; then
    echo "Docker is not installed."
    exit 1
fi

# Create the root environment file if missing
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Root .env file created."
else
    echo "Root .env file already exists."
fi

# Create the backend environment file if missing
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "Backend .env file created."
else
    echo "Backend .env file already exists."
fi

echo "Setup completed successfully."
