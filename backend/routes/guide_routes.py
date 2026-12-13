from flask import Blueprint, jsonify, request
from database import get_db_cursor

guide_bp = Blueprint("guides", __name__, url_prefix="/api/activity-guides")


@guide_bp.get("")
def list_activity_guides():
    """List fitness activity guides with optional age_group filtering."""
    age_group = (request.args.get("age_group") or "").strip()

    with get_db_cursor() as cursor:
        if age_group:
            cursor.execute(
                """
                SELECT guide_id, title, age_group, activity_type, duration, description
                FROM activity_guides
                WHERE age_group = %s
                ORDER BY guide_id ASC
                """,
                (age_group,),
            )
        else:
            cursor.execute(
                """
                SELECT guide_id, title, age_group, activity_type, duration, description
                FROM activity_guides
                ORDER BY guide_id ASC
                """
            )
        rows = cursor.fetchall()

    return jsonify({"status": "success", "data": rows}), 200
