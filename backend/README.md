# FitTrack Backend (Flask + MySQL)

Backend REST API untuk aplikasi **FitTrack (X Team BMI Check)** menggunakan Flask dan MySQL.

## Persiapan Database MySQL

1. Pastikan MySQL Server sudah berjalan.
2. Impor skema dan data awal dari `schema.sql`:
   ```bash
   mysql -u root -p < schema.sql
   ```

## Menjalankan Backend

1. Salin `.env.example` menjadi `.env` dan sesuaikan kredensial MySQL:
   ```bash
   copy .env.example .env
   ```
2. Buat virtual environment dan instal dependensi:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Jalankan server Flask:
   ```bash
   python app.py
   ```
   Server akan berjalan di `http://localhost:5000` (cek `GET /api/health`).

## Pengujian Unit

```bash
python -m unittest discover -s tests -v
```
