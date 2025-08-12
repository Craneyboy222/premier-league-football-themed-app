#!/bin/bash

# Test script for running all tests

set -e

# Run backend tests
echo "Running backend tests..."
npm run test:backend

# Run frontend tests
echo "Running frontend tests..."
npm run test:frontend

echo "All tests passed!"
