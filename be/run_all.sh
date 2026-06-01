#!/bin/bash

cleanup() {
    echo "Exiting script..."
    pkill -P $$
    exit 1
}

trap cleanup SIGINT

read -p "Enter the path to the frontend directory: " frontend_dir

echo "SELECT 'CREATE DATABASE tokoonlineanimepl_product_katalogpreorder' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'tokoonlineanimepl_product_katalogpreorder') \gexec" | psql "postgresql://postgres:postgres@localhost"
for file in sql/*.sql; do
    psql -a -f "$file" "postgresql://postgres:postgres@localhost/tokoonlineanimepl_product_katalogpreorder"
done

java -cp tokoonlineanimepl.product.katalogpreorder --module-path tokoonlineanimepl.product.katalogpreorder -m tokoonlineanimepl.product.katalogpreorder &

cd $frontend_dir && {
    npm install && {
        npm run json:server &
        npm run start &
    }
}

wait