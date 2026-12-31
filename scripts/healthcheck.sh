#!/bin/bash
set -e

# Check if the backend is responding through NGINX
if curl -fsS http://localhost/api/health > /dev/null; then
    echo "OK"
    exit 0
else
    echo "FAILED"
    exit 1
fi