#!/bin/bash
# chmod +x scripts/run-metro.sh

METRO_PORT=8081
PROJECT_DIR=$(pwd)

# 1. Check if Metro is running
if lsof -w -n -i tcp:$METRO_PORT > /dev/null; then
  echo "✅ Metro Bundler is already running on port $METRO_PORT. Skipping..."
  exit 0
fi

# 2. Open Terminal
echo "🚀 Starting Metro Bundler..."
osascript <<EOF
tell application "Terminal"
    activate
    do script "cd \"$PROJECT_DIR\" && pnpm run start"
end tell
EOF