#!/bin/sh
# Starts server/serve.mjs (the built book, build/main.pdf) in the background on 127.0.0.1:5211, logging to data/app.log.
# For an always-on POSIX host (the S21 under Termux, deployed with `node hub/cli.mjs deploy livre-electricite`
# from Fido-Ecosystem). Does nothing if it already answers. A new PDF is served as is: no restart needed.
cd "$(dirname "$0")/.." || exit 1
PORT=${PORT:-5211}
if curl -s -o /dev/null -m 5 "http://127.0.0.1:$PORT/health"; then echo "Livre is already running."; exit 0; fi
mkdir -p data
PORT=$PORT setsid nohup node server/serve.mjs >> data/app.log 2>&1 < /dev/null &
echo $! > data/app.pid
echo "Livre starting on http://127.0.0.1:$PORT/"
