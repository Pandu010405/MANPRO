from flask import Blueprint, jsonify, request
from database import get_db_cursor
from services.bmi_service import calculate_bmi, validate_measurement_input
from services.summary_service import build_dashboard_summary

measurement_bp = Blueprint("measurements", __name__, url_prefix="/api")


def _serialize_measurement(row):
    """Convert MySQL decimal/date fields into JSON-safe Python primitives."""
    return {
        "measurement_id": row["measurement_id"],
        "user_id": row["user_id"],
        "measurement_date": str(row["measurement_date"]),
        "weight_kg": float(row["weight_kg"]),
        "height_cm": float(row["height_cm"]),
        "age": row["age"],
        "bmi": float(row["bmi"]),
        "bmi_category": row["bmi_category"],
        "notes": row["notes"],
        "created_at": row["created_at"].isoformat() if row["created_at"] else None,
    }


@measurement_bp.post("/bmi/calculate")
def calculate_bmi_only():
    """Calculate BMI and category without persisting to the database."""
    payload = request.get_json(silent=True) or {}
    try:
        validated = validate_measurement_input(
            payload.get("weight_kg"),
            payload.get("height_cm"),
            payload.get("age"),
        )
    except ValueError as exc:
        return jsonify({"status": "error", "message": str(exc)}), 400

    result = calculate_bmi(validated["weight_kg"], validated["height_cm"])
    return jsonify({
        "status": "success",
        "data": {
            "weight_kg": validated["weight_kg"],
            "height_cm": validated["height_cm"],
            "age": validated["age"],
            **result,
        },
    }), 200


@measurement_bp.post("/measurements")
def create_measurement():
    """Validate input, calculate BMI, and store measurement in MySQL."""
    payload = request.get_json(silent=True) or {}
    user_id = payload.get("user_id", 1)
    notes = (payload.get("notes") or "").strip() or None

    try:
        user_id = int(user_id)
        validated = validate_measurement_input(
            payload.get("weight_kg"),
            payload.get("height_cm"),
            payload.get("age"),
            payload.get("measurement_date"),
        )
    except (TypeError, ValueError) as exc:
        return jsonify({"status": "error", "message": str(exc)}), 400

    bmi_result = calculate_bmi(validated["weight_kg"], validated["height_cm"])

    with get_db_cursor(commit=True) as cursor:
        cursor.execute(
            """
            INSERT INTO measurements
                (user_id, measurement_date, weight_kg, height_cm, age, bmi, bmi_category, notes)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                user_id,
                validated["measurement_date"],
                validated["weight_kg"],
                validated["height_cm"],
                validated["age"],
                bmi_result["bmi"],
                bmi_result["bmi_category"],
                notes,
            ),
        )
        measurement_id = cursor.lastrowid

    return jsonify({
        "status": "success",
        "data": {
            "measurement_id": measurement_id,
            "user_id": user_id,
            "measurement_date": validated["measurement_date"],
            "weight_kg": validated["weight_kg"],
            "height_cm": validated["height_cm"],
            "age": validated["age"],
            "notes": notes,
            **bmi_result,
        },
    }), 201


@measurement_bp.get("/measurements")
def list_measurements():
    """List measurement history for a user ordered by date descending."""
    user_id = request.args.get("user_id", default=1, type=int)
    limit = request.args.get("limit", default=30, type=int)
    limit = max(1, min(limit, 100))

    with get_db_cursor() as cursor:
        cursor.execute(
            """
            SELECT measurement_id, user_id, measurement_date, weight_kg, height_cm,
                   age, bmi, bmi_category, notes, created_at
            FROM measurements
            WHERE user_id = %s
            ORDER BY measurement_date DESC, measurement_id DESC
            LIMIT %s
            """,
            (user_id, limit),
        )
        rows = cursor.fetchall()

    return jsonify({
        "status": "success",
        "data": [_serialize_measurement(row) for row in rows],
    }), 200


@measurement_bp.delete("/measurements/<int:measurement_id>")
def delete_measurement(measurement_id):
    """Delete a measurement record by its ID."""
    with get_db_cursor(commit=True) as cursor:
        cursor.execute(
            "DELETE FROM measurements WHERE measurement_id = %s",
            (measurement_id,),
        )
        deleted = cursor.rowcount

    if deleted == 0:
        return jsonify({
            "status": "error",
            "message": "Data pengukuran tidak ditemukan.",
        }), 404

    return jsonify({
        "status": "success",
        "message": "Data pengukuran berhasil dihapus.",
    }), 200


@measurement_bp.get("/dashboard/summary")
def dashboard_summary():
    """Return aggregated dashboard metrics and chart series for a user."""
    user_id = request.args.get("user_id", default=1, type=int)

    with get_db_cursor() as cursor:
        cursor.execute(
            """
            SELECT measurement_id, user_id, measurement_date, weight_kg, height_cm,
                   age, bmi, bmi_category, notes, created_at
            FROM measurements
            WHERE user_id = %s
            ORDER BY measurement_date ASC, measurement_id ASC
            """,
            (user_id,),
        )
        rows = cursor.fetchall()

    summary = build_dashboard_summary(rows)
    chart_data = [
        {
            "measurement_date": str(row["measurement_date"]),
            "weight_kg": float(row["weight_kg"]),
            "bmi": float(row["bmi"]),
        }
        for row in rows
    ]

    return jsonify({
        "status": "success",
        "data": {
            "summary": summary,
            "chart": chart_data,
        },
    }), 200
