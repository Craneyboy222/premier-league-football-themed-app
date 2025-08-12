#!/bin/bash

# Deployment script for deploying the application

set -e

# Build the application
./scripts/build.sh

# Deploy to AWS

echo "Deploying to AWS S3..."
aws s3 sync ./build/ s3://your-bucket-name --delete

# Restart server on EC2
echo "Restarting application on EC2..."
ssh ec2-user@your-ec2-instance 'sudo systemctl restart your-app.service'

echo "Deployment complete!"
