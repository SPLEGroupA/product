#!/bin/bash

cleanup() {
    echo "Exiting script..."
    pkill -P $$
    exit 1
}

trap cleanup SIGINT

read -p "Enter the path to the frontend directory: " frontend_dir

echo "SELECT 'CREATE DATABASE tokoonlineanimepl_product_loyaltycore' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'tokoonlineanimepl_product_loyaltycore') \gexec" | psql "postgresql://postgres:postgres@localhost"
for file in sql/*.sql; do
    psql -a -f "$file" "postgresql://postgres:postgres@localhost/tokoonlineanimepl_product_loyaltycore"
done

java -cp tokoonlineanimepl.product.loyaltycore --module-path tokoonlineanimepl.product.loyaltycore -m tokoonlineanimepl.product.loyaltycore &

cd $frontend_dir && {
    npm install && {
        npm run json:server &
        npm run start &
    }
}

wait