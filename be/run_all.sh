#!/bin/bash

cleanup() {
    echo "Exiting script..."
    pkill -P $$
    exit 1
}

trap cleanup SIGINT

read -p "Enter the path to the frontend directory: " frontend_dir

echo "SELECT 'CREATE DATABASE tokoonlineanimepl_product_katalogreviewratingwishlist' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'tokoonlineanimepl_product_katalogreviewratingwishlist') \gexec" | psql "postgresql://postgres:postgres@localhost"
for file in sql/*.sql; do
    psql -a -f "$file" "postgresql://postgres:postgres@localhost/tokoonlineanimepl_product_katalogreviewratingwishlist"
done

java -cp tokoonlineanimepl.product.katalogreviewratingwishlist --module-path tokoonlineanimepl.product.katalogreviewratingwishlist -m tokoonlineanimepl.product.katalogreviewratingwishlist &

cd $frontend_dir && {
    npm install && {
        npm run json:server &
        npm run start &
    }
}

wait