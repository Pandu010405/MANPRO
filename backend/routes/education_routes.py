from flask import Blueprint, jsonify, request
from database import get_db_cursor

education_bp = Blueprint("education", __name__, url_prefix="/api/education")


@education_bp.get("")
def list_education_contents():
    """List educational materials with optional category and material_type filters."""
    category = (request.args.get("category") or "").strip()
    material_type = (request.args.get("type") or "").strip()

    conditions = []
    params = []
    if category:
        conditions.append("category = %s")
        params.append(category)
    if material_type:
        conditions.append("material_type = %s")
        params.append(material_type)

    where_clause = f"WHERE {' AND '.join(conditions)}" if conditions else ""

    with get_db_cursor() as cursor:
        cursor.execute(
            f"""
            SELECT content_id, title, category, material_type, content, source_reference, published_at
            FROM education_contents
            {where_clause}
            ORDER BY published_at DESC, content_id DESC
            """,
            tuple(params),
        )
        rows = cursor.fetchall()

    for row in rows:
        if row.get("published_at"):
            row["published_at"] = row["published_at"].isoformat()

    return jsonify({"status": "success", "data": rows}), 200


@education_bp.get("/<int:content_id>")
def get_education_detail(content_id):
    """Fetch a single educational content item by ID."""
    with get_db_cursor() as cursor:
        cursor.execute(
            """
            SELECT content_id, title, category, material_type, content, source_reference, published_at
            FROM education_contents
            WHERE content_id = %s
            """,
            (content_id,),
        )
        row = cursor.fetchone()

    if not row:
        return jsonify({
            "status": "error",
            "message": "Materi edukasi tidak ditemukan.",
        }), 404

    if row.get("published_at"):
        row["published_at"] = row["published_at"].isoformat()

    return jsonify({"status": "success", "data": row}), 200
