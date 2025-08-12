#!/bin/bash

# Build script for compiling the application

set -e

# Build the frontend application
echo "Building frontend..."
npm run build:frontend

# Build the backend application
echo "Building backend..."
npm run build:backend

echo "Build complete!"
