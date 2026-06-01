-- Demo seed for Akiba Reserve: catalog deltas, review-rating, and wishlist.
-- Idempotent: safe to run multiple times after Hibernate creates the tables.

INSERT INTO katalogproduk_comp (id_produk, nama, harga, kategori, deskripsi, stok, gambar_url, objectName)
VALUES
  (
    '11111111-1111-4111-8111-111111111111',
    'Nendoroid Gojo Satoru',
    375000,
    'Figure',
    'Figure chibi Gojo Satoru dengan ekspresi dan pose alternatif.',
    8,
    'https://images.goodsmile.info/cgm/images/product/20201217/10496/78195/large/c75ca7c6b6adf3d6694278aac9c61438.jpg',
    'tokoonlineanimepl.katalogproduk.core.model.KatalogProdukImpl'
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'Demon Slayer Acrylic Stand',
    95000,
    'Merchandise',
    'Acrylic stand karakter anime untuk display meja koleksi.',
    15,
    '',
    'tokoonlineanimepl.katalogproduk.core.model.KatalogProdukImpl'
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    'One Piece Trading Card Booster',
    65000,
    'Trading Card',
    'Booster pack kartu koleksi One Piece untuk kolektor dan pemain.',
    24,
    '',
    'tokoonlineanimepl.katalogproduk.core.model.KatalogProdukImpl'
  )
ON CONFLICT (id_produk) DO UPDATE SET
  nama = EXCLUDED.nama,
  harga = EXCLUDED.harga,
  kategori = EXCLUDED.kategori,
  deskripsi = EXCLUDED.deskripsi,
  stok = EXCLUDED.stok,
  gambar_url = EXCLUDED.gambar_url,
  objectName = EXCLUDED.objectName;

INSERT INTO katalogproduk_impl (id_produk)
VALUES
  ('11111111-1111-4111-8111-111111111111'),
  ('22222222-2222-4222-8222-222222222222'),
  ('33333333-3333-4333-8333-333333333333')
ON CONFLICT (id_produk) DO NOTHING;

-- Exclusive catalog product.
INSERT INTO katalogproduk_comp (id_produk, nama, harga, kategori, deskripsi, stok, gambar_url, objectName)
VALUES
  (
    '44444444-4444-4444-8444-444444444444',
    'Miku Sakura Festival Edition',
    525000,
    'Figure',
    'Edisi event terbatas dengan warna sakura dan bonus display base.',
    5,
    'https://images.goodsmile.info/cgm/images/product/20230620/14588/115358/large/bf4142639d6dc348f24341cdd5df8224.jpg',
    'tokoonlineanimepl.katalogproduk.core.model.KatalogProdukImpl'
  ),
  (
    '44444444-4444-4444-8444-444444444445',
    NULL,
    0,
    NULL,
    NULL,
    0,
    NULL,
    'tokoonlineanimepl.katalogproduk.katalogprodukeksklusif.model.KatalogProdukImpl'
  )
ON CONFLICT (id_produk) DO UPDATE SET
  nama = EXCLUDED.nama,
  harga = EXCLUDED.harga,
  kategori = EXCLUDED.kategori,
  deskripsi = EXCLUDED.deskripsi,
  stok = EXCLUDED.stok,
  gambar_url = EXCLUDED.gambar_url,
  objectName = EXCLUDED.objectName;

INSERT INTO katalogproduk_impl (id_produk)
VALUES ('44444444-4444-4444-8444-444444444444')
ON CONFLICT (id_produk) DO NOTHING;

INSERT INTO katalogproduk_katalogprodukeksklusif (id_produk, label_eksklusif, record_id_produk)
VALUES (
  '44444444-4444-4444-8444-444444444445',
  'Event Limited',
  '44444444-4444-4444-8444-444444444444'
)
ON CONFLICT (id_produk) DO UPDATE SET
  label_eksklusif = EXCLUDED.label_eksklusif,
  record_id_produk = EXCLUDED.record_id_produk;

-- Pre-owned catalog product.
INSERT INTO katalogproduk_comp (id_produk, nama, harga, kategori, deskripsi, stok, gambar_url, objectName)
VALUES
  (
    '55555555-5555-4555-8555-555555555555',
    'Pre-Owned Gundam RX-78-2 MG',
    420000,
    'Model Kit',
    'Model kit pre-owned, box terbuka, runner lengkap dan belum dirakit.',
    3,
    '',
    'tokoonlineanimepl.katalogproduk.core.model.KatalogProdukImpl'
  ),
  (
    '55555555-5555-4555-8555-555555555556',
    NULL,
    0,
    NULL,
    NULL,
    0,
    NULL,
    'tokoonlineanimepl.katalogproduk.katalogprodukpreowned.model.KatalogProdukImpl'
  )
ON CONFLICT (id_produk) DO UPDATE SET
  nama = EXCLUDED.nama,
  harga = EXCLUDED.harga,
  kategori = EXCLUDED.kategori,
  deskripsi = EXCLUDED.deskripsi,
  stok = EXCLUDED.stok,
  gambar_url = EXCLUDED.gambar_url,
  objectName = EXCLUDED.objectName;

INSERT INTO katalogproduk_impl (id_produk)
VALUES ('55555555-5555-4555-8555-555555555555')
ON CONFLICT (id_produk) DO NOTHING;

INSERT INTO katalogproduk_katalogprodukpreowned (id_produk, kondisi, record_id_produk)
VALUES (
  '55555555-5555-4555-8555-555555555556',
  'Box terbuka, runner lengkap',
  '55555555-5555-4555-8555-555555555555'
)
ON CONFLICT (id_produk) DO UPDATE SET
  kondisi = EXCLUDED.kondisi,
  record_id_produk = EXCLUDED.record_id_produk;

INSERT INTO reviewandrating_comp (
  id_review,
  produk_ref,
  customer_email,
  rating,
  komentar,
  tanggal_review,
  objectName
)
VALUES
  (
    '66666666-6666-4666-8666-666666666666',
    '11111111-1111-4111-8111-111111111111',
    'customer@akibareserve.test',
    5,
    'Detail figure rapi dan cocok untuk koleksi meja.',
    '2026-06-01',
    'tokoonlineanimepl.reviewandrating.core.model.ReviewAndRatingImpl'
  ),
  (
    '77777777-7777-4777-8777-777777777777',
    '44444444-4444-4444-8444-444444444444',
    'customer@akibareserve.test',
    4,
    'Edisi event menarik, harga lumayan tinggi tapi tampilannya premium.',
    '2026-06-01',
    'tokoonlineanimepl.reviewandrating.core.model.ReviewAndRatingImpl'
  )
ON CONFLICT (id_review) DO UPDATE SET
  produk_ref = EXCLUDED.produk_ref,
  customer_email = EXCLUDED.customer_email,
  rating = EXCLUDED.rating,
  komentar = EXCLUDED.komentar,
  tanggal_review = EXCLUDED.tanggal_review,
  objectName = EXCLUDED.objectName;

INSERT INTO reviewandrating_impl (id_review)
VALUES
  ('66666666-6666-4666-8666-666666666666'),
  ('77777777-7777-4777-8777-777777777777')
ON CONFLICT (id_review) DO NOTHING;

INSERT INTO wishlist_comp (
  id_wishlist,
  produk_ref,
  customer_email,
  tanggal_ditambahkan,
  objectName
)
VALUES
  (
    '88888888-8888-4888-8888-888888888888',
    '11111111-1111-4111-8111-111111111111',
    'customer@akibareserve.test',
    '2026-06-01',
    'tokoonlineanimepl.wishlist.core.model.WishlistImpl'
  ),
  (
    '99999999-9999-4999-8999-999999999999',
    '55555555-5555-4555-8555-555555555555',
    'customer@akibareserve.test',
    '2026-06-01',
    'tokoonlineanimepl.wishlist.core.model.WishlistImpl'
  )
ON CONFLICT (id_wishlist) DO UPDATE SET
  produk_ref = EXCLUDED.produk_ref,
  customer_email = EXCLUDED.customer_email,
  tanggal_ditambahkan = EXCLUDED.tanggal_ditambahkan,
  objectName = EXCLUDED.objectName;

INSERT INTO wishlist_impl (id_wishlist)
VALUES
  ('88888888-8888-4888-8888-888888888888'),
  ('99999999-9999-4999-8999-999999999999')
ON CONFLICT (id_wishlist) DO NOTHING;
