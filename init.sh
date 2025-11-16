#!/bin/bash
set -e

echo "🚀 Initializing LocalStack S3..."

awslocal s3 mb s3://local-bucket

echo "✅ Bucket 'local-bucket' created"
