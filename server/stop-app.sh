#!/bin/sh
# Stops the server started by start-app.sh.
cd "$(dirname "$0")/.." || exit 1
pid=$(cat data/app.pid 2>/dev/null)
if [ -n "$pid" ] && grep -q "serve.mjs" "/proc/$pid/cmdline" 2>/dev/null; then
  kill "$pid"; rm -f data/app.pid; echo "Encyclopedia stopped."
else
  rm -f data/app.pid; echo "Encyclopedia was not running."
fi
