from flask import jsonify
from sqlalchemy.exc import IntegrityError
from extensions import db

def commit_data():

    try:
        db.session.commit()
        return None

    except IntegrityError as e:

        db.session.rollback()

        return jsonify({
            "message": "Database integrity error",
            "error": str(e.orig)
        }), 400

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Unexpected error",
            "error": str(e)
        }), 500