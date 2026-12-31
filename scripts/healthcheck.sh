
#!/bin/bash
set -e

# Check if the backend is responding
if curl -fsS http://localhost:8000/health > /dev/null; then
    echo "OK"
    exit 0
else
    echo "FAILED"
    exit 1
fi
