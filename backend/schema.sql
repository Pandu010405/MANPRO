CREATE DATABASE IF NOT EXISTS fittrack_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE fittrack_db;

CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS measurements (
    measurement_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    measurement_date DATE NOT NULL,
    weight_kg DECIMAL(5,2) NOT NULL,
    height_cm DECIMAL(5,2) NOT NULL,
    age INT NULL,
    bmi DECIMAL(4,1) NOT NULL,
    bmi_category ENUM('Kurang', 'Normal', 'Berlebih', 'Obesitas') NOT NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_measurements_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
    INDEX idx_user_date (user_id, measurement_date)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS activity_guides (
    guide_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    age_group VARCHAR(50) NOT NULL,
    activity_type VARCHAR(50) NOT NULL,
    duration VARCHAR(100) NOT NULL,
    description TEXT NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS education_contents (
    content_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    material_type ENUM('Artikel', 'E-Book', 'Jurnal') NOT NULL,
    content TEXT NOT NULL,
    source_reference VARCHAR(255) NULL,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Seed default user for initial development (password: password123)
INSERT IGNORE INTO users (user_id, name, email, password_hash)
VALUES (1, 'David W.', 'david@xteamgym.com', 'scrypt:32768:8:1$defaultseed$00000000000000000000000000000000');

-- Seed sample activity guides
INSERT INTO activity_guides (title, age_group, activity_type, duration, description)
SELECT * FROM (
    SELECT 'Latihan Kardio Ringan', 'Remaja (13-17)', 'Kardio', '30 menit / 3-4x seminggu',
           'Jogging ringan, bersepeda, atau lompat tali untuk menjaga kebugaran jantung dan metabolisme.'
    UNION ALL
    SELECT 'Latihan Kekuatan & Hipertrofi', 'Dewasa (18-59)', 'Kekuatan', '45-60 menit / 3-4x seminggu',
           'Latihan beban terstruktur (upper/lower body) untuk membentuk massa otot dan menjaga komposisi tubuh ideal.'
    UNION ALL
    SELECT 'Mobilitas & Jalan Santai', 'Lansia (60+)', 'Fleksibilitas', '20-30 menit / 4-5x seminggu',
           'Jalan santai dan peregangan sendi untuk menjaga keseimbangan, fleksibilitas, dan kesehatan kardiovaskular.'
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM activity_guides LIMIT 1);

-- Seed sample education contents
INSERT INTO education_contents (title, category, material_type, content, source_reference)
SELECT * FROM (
    SELECT 'Memahami Indeks Massa Tubuh (IMT) dan Batasannya', 'Kesehatan', 'Artikel',
           'Indeks Massa Tubuh (IMT) adalah metode skrining awal untuk mengklasifikasikan berat badan berdasarkan rasio berat dan tinggi badan. Meski praktis, IMT tidak membedakan massa otot dan massa lemak secara langsung.',
           'WHO & Kemenkes RI'
    UNION ALL
    SELECT 'Panduan Nutrisi Seimbang untuk Member Gym', 'Nutrisi', 'E-Book',
           'Asupan protein, karbohidrat kompleks, lemak sehat, dan hidrasi minimal 500ml pasca latihan membantu pemulihan otot serta menjaga berat badan tetap terkontrol.',
           'X Team Gym Performance Lab'
    UNION ALL
    SELECT 'Pengaruh Latihan Beban terhadap Komposisi Tubuh', 'Latihan', 'Jurnal',
           'Kombinasi latihan resistensi dan defisit kalori ringan terbukti efektif menurunkan persentase lemak tubuh sekaligus mempertahankan massa otot.',
           'Journal of Sports Science & Fitness'
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM education_contents LIMIT 1);
