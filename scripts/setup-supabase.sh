#!/bin/bash

# Supabase Setup Script
# Execute this script to set up the Supabase database

echo "Setting up Supabase for ShowBiz..."

# Check if supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "Installing supabase CLI..."
    npm install -g supabase
fi

# Apply migrations
echo "Applying database migrations..."
supabase db push --project-ref $(cat .env.local | grep NEXT_PUBLIC_SUPABASE_URL | cut -d'=' -f2 | sed 's|https://\(.*\).supabase.co|\1|')

# Wait for database to be ready
sleep 5

# Run SQL file if db push fails
if [ $? -ne 0 ]; then
    echo "Trying alternative: running SQL file directly..."
    # Note: You need to run this SQL in Supabase dashboard SQL Editor
    echo "SQL file location: supabase/migrations/00000000000001_initial_schema.sql"
fi

echo "Supabase setup complete!"