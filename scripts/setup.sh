#!/bin/bash

# Setup script for initializing the development environment

set -e

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

# Install PostgreSQL if not already installed
echo "Checking for PostgreSQL..."
if ! command -v psql &> /dev/null
then
    echo "PostgreSQL could not be found, installing..."
    sudo apt-get update
    sudo apt-get install -y postgresql postgresql-contrib
fi

# Setup the PostgreSQL database
echo "Setting up PostgreSQL database..."
sudo -u postgres psql -c "CREATE USER app_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "CREATE DATABASE app_db OWNER app_user;"

# Run migrations and seed the database
./scripts/migrate.sh
./scripts/seed.sh

# Set up environment variables
echo "Setting up environment variables..."
cp .env.example .env

# Done
echo "Setup complete!"
