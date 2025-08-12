#!/bin/bash

# Database seeding script

set -e

# Seed the database with initial data using a Node.js seeding tool such as 'sequelize-cli' or equivalent
echo "Seeding database..."
npx sequelize-cli db:seed:all

echo "Database seeded successfully!"
