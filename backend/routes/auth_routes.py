from flask import Blueprint, jsonify, request
from werkzeug.security import check_password_hash, generate_password_hash
from database import get_db_cursor

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/register")
def register():
    """Register a new FitTrack user account."""
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""

    if not name or not email or len(password) < 6:
        return jsonify({
            "status": "error",
            "message": "Nama, email, dan password minimal 6 karakter wajib diisi.",
        }), 400

    password_hash = generate_password_hash(password)

    with get_db_cursor(commit=True) as cursor:
        cursor.execute("SELECT user_id FROM users WHERE email = %s", (email,))
        if cursor.fetchone():
            return jsonify({
                "status": "error",
                "message": "Email sudah terdaftar.",
            }), 409

        cursor.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (%s, %s, %s)",
            (name, email, password_hash),
        )
        user_id = cursor.lastrowid

    return jsonify({
        "status": "success",
        "data": {"user_id": user_id, "name": name, "email": email},
    }), 201


@auth_bp.post("/login")
def login():
    """Authenticate an existing user by email and password."""
    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""

    if not email or not password:
        return jsonify({
            "status": "error",
            "message": "Email dan password wajib diisi.",
        }), 400

    with get_db_cursor() as cursor:
        cursor.execute(
            "SELECT user_id, name, email, password_hash FROM users WHERE email = %s",
            (email,),
        )
        user = cursor.fetchone()

    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({
            "status": "error",
            "message": "Email atau password tidak sesuai.",
        }), 401

    return jsonify({
        "status": "success",
        "data": {
            "user_id": user["user_id"],
            "name": user["name"],
            "email": user["email"],
        },
    }), 200
