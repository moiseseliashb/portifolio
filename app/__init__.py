import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask


def create_app():
    project_root = Path(__file__).resolve().parent.parent
    load_dotenv(project_root / ".env")

    app = Flask(
        __name__,
        static_folder="../public/static",
        static_url_path="/static",
    )

    app.config.update(
        SECRET_KEY=os.getenv("SECRET_KEY"),
        DEBUG=os.getenv("FLASK_DEBUG", "0").lower() in ("1", "true", "yes"),
        SITE_NAME=os.getenv("SITE_NAME", "Moisés Elias"),
        SITE_ROLE=os.getenv("SITE_ROLE", "Desenvolvedor de Software"),
        SITE_EMAIL=os.getenv("SITE_EMAIL", ""),
        SITE_GITHUB=os.getenv("SITE_GITHUB", ""),
        SITE_LINKEDIN=os.getenv("SITE_LINKEDIN", ""),
        SITE_INSTAGRAM=os.getenv("SITE_INSTAGRAM", ""),
        SITE_WHATSAPP=os.getenv("SITE_WHATSAPP", ""),
        SITE_CV_URL=os.getenv("SITE_CV_URL", ""),
        SITE_LOCATION=os.getenv("SITE_LOCATION", "Angola"),
    )

    if not app.config["SECRET_KEY"]:
        raise RuntimeError("A variável SECRET_KEY não está configurada no ficheiro .env.")

    @app.context_processor
    def inject_site_settings():
        return {"site": app.config}

    from app.routes import main
    app.register_blueprint(main)
    return app
