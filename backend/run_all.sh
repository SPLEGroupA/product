#!/bin/bash

cleanup() {
    echo "Exiting script..."
    pkill -P $$
    exit 1
}

trap cleanup SIGINT

read -p "Enter the path to the frontend directory: " frontend_dir

echo "SELECT 'CREATE DATABASE tokoonlineanimepl_product_katalogonly' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'tokoonlineanimepl_product_katalogonly') \gexec" | psql "postgresql://postgres:postgres@localhost"
for file in sql/*.sql; do
    psql -a -f "$file" "postgresql://postgres:postgres@localhost/tokoonlineanimepl_product_katalogonly"
done

java -cp tokoonlineanimepl.product.katalogonly --module-path tokoonlineanimepl.product.katalogonly -m tokoonlineanimepl.product.katalogonly &

cd $frontend_dir && {
    npm install && {
        npm run json:server &
        npm run start &
    }
}

wait