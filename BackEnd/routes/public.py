from flask import Blueprint, jsonify

from models.trip import Trip
from schemas.trip_schema import TripSchema


public_bp = Blueprint(
    'public_bp',
    __name__
)


@public_bp.route('/public/trips', methods=['GET'])
def public_trips():

    trips = Trip.query.all()

    return jsonify(
        TripSchema.dump(trips)
    )