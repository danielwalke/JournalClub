#!/bin/bash

set -e

echo "Starting KARMA Presentation..."
echo "================================"

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Start the presentation
echo "Starting KARMA presentation (using Reveal.js)..."
echo "The presentation will be available at: http://localhost:3030/presentation.html"
echo "Press Ctrl+C to stop the presentation server"
echo ""

# Use a simple HTTP server to serve the HTML
python3 -m http.server 3030 &

# Wait for server to start
sleep 2

echo "Presentation is now running at: http://localhost:3030/presentation.html"

# Keep the script running
wait
