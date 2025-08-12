#!/bin/bash

# Database migration script

set -e

# Apply database migrations using a Node.js migration tool such as 'sequelize-cli' or equivalent
echo "Applying database migrations..."
npx sequelize-cli db:migrate

echo "Database migrations applied successfully!"
