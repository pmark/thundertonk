#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="${1:-$(pwd)}"
cd "$ROOT_DIR"

if [ ! -f package.json ]; then
  echo "Error: package.json was not found in $ROOT_DIR" >&2
  exit 1
fi

if [ -f pnpm-lock.yaml ]; then
  PACKAGE_MANAGER="pnpm"
  DETECTED_BUILD_COMMAND="pnpm build"
elif [ -f yarn.lock ]; then
  PACKAGE_MANAGER="yarn"
  DETECTED_BUILD_COMMAND="yarn build"
elif [ -f package-lock.json ]; then
  PACKAGE_MANAGER="npm"
  DETECTED_BUILD_COMMAND="npm run build"
else
  PACKAGE_MANAGER="npm"
  DETECTED_BUILD_COMMAND="npm run build"
fi

DETECTED_PROJECT_NAME="$(basename "$ROOT_DIR" | tr '[:upper:]' '[:lower:]' | tr -c 'a-z0-9-' '-' | sed 's/--*/-/g; s/^-//; s/-$//')"
PROJECT_NAME="${CLOUDFLARE_PAGES_PROJECT_NAME:-$DETECTED_PROJECT_NAME}"
FRAMEWORK_PRESET="${CLOUDFLARE_PAGES_FRAMEWORK_PRESET:-Astro}"
BUILD_COMMAND="${CLOUDFLARE_PAGES_BUILD_COMMAND:-$DETECTED_BUILD_COMMAND}"
BUILD_OUTPUT_DIR="${CLOUDFLARE_PAGES_BUILD_OUTPUT_DIR:-dist}"
PRODUCTION_BRANCH="$(git branch --show-current 2>/dev/null || true)"
PRODUCTION_BRANCH="${PRODUCTION_BRANCH:-main}"
REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
NODE_RANGE="$(node -e "const p=require('./package.json'); console.log((p.engines && p.engines.node) || '')" 2>/dev/null || true)"
NODE_VERSION="$(node -e "const range = process.argv[1] || ''; console.log((range.match(/[0-9]+\\.[0-9]+\\.[0-9]+/) || [''])[0])" "$NODE_RANGE" 2>/dev/null || true)"

echo "Cloudflare Pages Git Integration Preflight"
echo
echo "Project name:       $PROJECT_NAME"
echo "Production branch:  $PRODUCTION_BRANCH"
echo "Package manager:    $PACKAGE_MANAGER"
echo "Build command:      $BUILD_COMMAND"
echo "Build output dir:   $BUILD_OUTPUT_DIR"
if [ -n "$NODE_RANGE" ]; then
  echo "Node engine:        $NODE_RANGE"
else
  echo "Node engine:        Cloudflare default unless configured"
fi
if [ -n "$REMOTE_URL" ]; then
  echo "Git remote:         $REMOTE_URL"
else
  echo "Git remote:         none configured"
fi
echo

echo "Running local production build..."
$BUILD_COMMAND

echo
echo "Use these values in Cloudflare Pages:"
echo "  Framework preset: $FRAMEWORK_PRESET"
echo "  Project name:     $PROJECT_NAME"
echo "  Production branch: $PRODUCTION_BRANCH"
echo "  Build command:    $BUILD_COMMAND"
echo "  Build directory:  $BUILD_OUTPUT_DIR"
echo "  Deploy command:   leave blank"
if [ -n "$NODE_VERSION" ]; then
  echo "  Environment var:  NODE_VERSION=$NODE_VERSION"
elif [ -n "$NODE_RANGE" ]; then
  echo "  Environment var:  choose a concrete NODE_VERSION matching '$NODE_RANGE'"
fi

if [ -z "$REMOTE_URL" ]; then
  echo
  echo "Before Cloudflare can connect this project, create a GitHub or GitLab repo,"
  echo "add it as origin, commit the deployment files, and push $PRODUCTION_BRANCH."
fi
