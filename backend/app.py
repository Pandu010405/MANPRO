from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from database import get_db_cursor
from routes.auth_routes import auth_bp
from routes.measurement_routes import measurement_bp
from routes.guide_routes import guide_bp
from routes.education_routes import education_bp


def create_app():
    """Create and configure the FitTrack Flask application."""
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    app.register_blueprint(auth_bp)
    app.register_blueprint(measurement_bp)
    app.register_blueprint(guide_bp)
    app.register_blueprint(education_bp)

    @app.get("/api/health")
    def health_check():
        try:
            with get_db_cursor() as cursor:
                cursor.execute("SELECT 1 AS ok")
                cursor.fetchone()
            return jsonify({"status": "success", "database": "connected"}), 200
        except Exception as exc:
            return jsonify({
                "status": "error",
                "database": "disconnected",
                "message": str(exc),
            }), 500

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=Config.FLASK_PORT, debug=Config.DEBUG)
