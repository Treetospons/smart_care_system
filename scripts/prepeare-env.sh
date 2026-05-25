#!/usr/bin/env bash
set -euo pipefail

# ==========================================
# Script: Prepare Environment Variables
# Description: Syncs version and versionCode from package.json to the target .env file.
# Usage: ENVFILE=.env.develop ./scripts/prepeare-env.sh
# ==========================================

# Function for error logging
error_exit() {
    echo "❌ Error: $1" >&2
    exit 1
}

# Resolve paths safely
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
PACKAGE_JSON="$PROJECT_ROOT/package.json"

# specific checking for ENVFILE variable
if [ -z "${ENVFILE:-}" ]; then
    error_exit "ENVFILE environment variable is not set. Usage: ENVFILE=.env.develop $0"
fi

ENV_FILE="$PROJECT_ROOT/$ENVFILE"

# Validate file existence
[ -f "$PACKAGE_JSON" ] || error_exit "package.json not found at $PACKAGE_JSON"
[ -f "$ENV_FILE" ] || error_exit "Target env file not found at $ENV_FILE"

# extract version and versionCode in a single node process for performance
# Output format: "version|versionCode"
EXTRACTED_DATA=$(node -p "
  try {
    const pkg = require('$PACKAGE_JSON');
    [pkg.version, pkg.versionCode].join('|');
  } catch (e) {
    process.exit(1);
  }
")

# safe split using IFS
IFS='|' read -r VERSION VERSION_CODE <<< "$EXTRACTED_DATA"

# Validate extracted values
if [ -z "$VERSION" ] || [ "$VERSION" = "undefined" ]; then
    error_exit "Valid 'version' not found in package.json"
fi
if [ -z "$VERSION_CODE" ] || [ "$VERSION_CODE" = "undefined" ]; then
    error_exit "Valid 'versionCode' not found in package.json"
fi

echo "📦 Extracted from package.json:"
echo "   - Version: $VERSION"
echo "   - Version Code: $VERSION_CODE"
 
# Update .env file atomically
# 1. Use | delimiter for sed to prevent issues with slashes in version strings
# 2. strict validation using set -e ensures we stop if sed fails
echo "🔄 Updating $ENVFILE"

if sed -i '' -e "s|^VERSION_CODE=.*|VERSION_CODE=$VERSION_CODE|" \
             -e "s|^VERSION_NAME=.*|VERSION_NAME=$VERSION|" "$ENV_FILE"; then
    echo "✅ Successfully updated $ENVFILE"
else
    error_exit "Failed to update $ENVFILE"
fi

# Verification
grep "^VERSION_" "$ENV_FILE"
