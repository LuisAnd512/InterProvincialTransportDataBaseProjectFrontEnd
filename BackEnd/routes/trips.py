from flask import Blueprint, jsonify, request
from datetime import datetime

from extensions import db
from models.trip import Trip
from models.route import Route
from models.bus import Bus
from models.driver import Driver

from models.enums import (
    TripStatus,
    BusStatus,
    DriverStatus
)

from schemas.trip_schema import TripSchema

trip_bp = Blueprint('trip_bp', __name__)

trip_schema = TripSchema()
trips_schema = TripSchema(many=True)


@trip_bp.route('/trips', methods=['GET'])
def get_trips():

    trips = Trip.query.all()

    return jsonify(
        trips_schema.dump(trips)
    )


@trip_bp.route('/trips/<int:id>', methods=['GET'])
def get_trip(id):

    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({
            "message": "Trip not found"
        }), 404

    return jsonify(
        trip_schema.dump(trip)
    )


@trip_bp.route('/trips', methods=['POST'])
def create_trip():

    data = request.json

    route = db.session.get(
        Route,
        data['route_id']
    )

    bus = db.session.get(
        Bus,
        data['bus_id']
    )

    driver = db.session.get(
        Driver,
        data['driver_id']
    )

    if not route:
        return jsonify({
            "message": "Route not found"
        }), 404

    if not bus:
        return jsonify({
            "message": "Bus not found"
        }), 404

    if not driver:
        return jsonify({
            "message": "Driver not found"
        }), 404

    if bus.status != BusStatus.active:
        return jsonify({
            "message": "Bus is not active"
        }), 400

    if driver.status != DriverStatus.active:
        return jsonify({
            "message": "Driver is not active"
        }), 400

    try:

        new_trip = Trip(
            route_id=data['route_id'],
            bus_id=data['bus_id'],
            driver_id=data['driver_id'],
            departure_datetime=datetime.fromisoformat(
                data['departure_datetime']
            ),
            arrival_datetime=datetime.fromisoformat(
                data['arrival_datetime']
            ),
            status=TripStatus(
                data.get('status', 'scheduled')
            )
        )

        db.session.add(new_trip)
        db.session.commit()

        return jsonify(
            trip_schema.dump(new_trip)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating trip",
            "error": str(e)
        }), 400


@trip_bp.route('/trips/<int:id>', methods=['PUT'])
def update_trip(id):

    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({
            "message": "Trip not found"
        }), 404

    data = request.json

    if 'route_id' in data:

        route = db.session.get(
            Route,
            data['route_id']
        )

        if not route:
            return jsonify({
                "message": "Route not found"
            }), 404

        trip.route_id = data['route_id']

    if 'bus_id' in data:

        bus = db.session.get(
            Bus,
            data['bus_id']
        )

        if not bus:
            return jsonify({
                "message": "Bus not found"
            }), 404

        if bus.status != BusStatus.active:
            return jsonify({
                "message": "Bus is not active"
            }), 400

        trip.bus_id = data['bus_id']

    if 'driver_id' in data:

        driver = db.session.get(
            Driver,
            data['driver_id']
        )

        if not driver:
            return jsonify({
                "message": "Driver not found"
            }), 404

        if driver.status != DriverStatus.active:
            return jsonify({
                "message": "Driver is not active"
            }), 400

        trip.driver_id = data['driver_id']

    if 'departure_datetime' in data:

        trip.departure_datetime = datetime.fromisoformat(
            data['departure_datetime']
        )

    if 'arrival_datetime' in data:

        trip.arrival_datetime = datetime.fromisoformat(
            data['arrival_datetime']
        )

    if 'status' in data:

        trip.status = TripStatus(
            data['status']
        )

    db.session.commit()

    return jsonify({
        "message": "Trip updated successfully"
    })


@trip_bp.route('/trips/<int:id>', methods=['DELETE'])
def delete_trip(id):

    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({
            "message": "Trip not found"
        }), 404

    db.session.delete(trip)
    db.session.commit()

    return jsonify({
        "message": "Trip deleted successfully"
    })

@trip_bp.route('/trips/<int:id>/status', methods=['PATCH'])
def update_trip_status(id):

    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({
            "message": "Trip not found"
        }), 404

    data = request.json

    try:

        trip.status = TripStatus(data['status'])

    except Exception as e:

        return jsonify({
            "message": "Invalid status",
            "error": str(e)
        }), 400

    error = db.session.commit()

    if error:
        return error

    return jsonify({
        "message": "Trip status updated"
    })