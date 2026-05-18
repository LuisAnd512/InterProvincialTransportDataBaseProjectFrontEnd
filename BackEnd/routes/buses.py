from flask import Blueprint, jsonify, request
from extensions import db
from models.bus import Bus
from models.enums import BusStatus
from schemas.bus_schema import BusSchema

bus_bp = Blueprint('bus_bp', __name__)

bus_schema = BusSchema()
buses_schema = BusSchema(many=True)


@bus_bp.route('/buses', methods=['GET'])
def get_buses():

    buses = Bus.query.all()

    return jsonify(
        buses_schema.dump(buses)
    )


@bus_bp.route('/buses/<int:id>', methods=['GET'])
def get_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({
            "message": "Bus not found"
        }), 404

    return jsonify(
        bus_schema.dump(bus)
    )


@bus_bp.route('/buses', methods=['POST'])
def create_bus():

    data = request.json

    try:

        new_bus = Bus(
            license_plate=data['license_plate'],
            model=data['model'],
            capacity=data['capacity'],
            status=BusStatus(
                data.get('status', 'active')
            )
        )

        db.session.add(new_bus)
        db.session.commit()

        return jsonify(
            bus_schema.dump(new_bus)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating bus",
            "error": str(e)
        }), 400


@bus_bp.route('/buses/<int:id>', methods=['PUT'])
def update_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({
            "message": "Bus not found"
        }), 404

    data = request.json

    bus.license_plate = data.get(
        'license_plate',
        bus.license_plate
    )

    bus.model = data.get(
        'model',
        bus.model
    )

    bus.capacity = data.get(
        'capacity',
        bus.capacity
    )

    if 'status' in data:
        bus.status = BusStatus(data['status'])

    db.session.commit()

    return jsonify({
        "message": "Bus updated successfully"
    })


@bus_bp.route('/buses/<int:id>', methods=['DELETE'])
def delete_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({
            "message": "Bus not found"
        }), 404

    db.session.delete(bus)
    db.session.commit()

    return jsonify({
        "message": "Bus deleted successfully"
    })

@bus_bp.route('/buses/<int:id>/status', methods=['PATCH'])
def update_bus_status(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({
            "message": "Bus not found"
        }), 404

    data = request.json

    try:

        bus.status = BusStatus(data['status'])

    except Exception as e:

        return jsonify({
            "message": "Invalid status",
            "error": str(e)
        }), 400

    error = db.session.commit()

    if error:
        return error

    return jsonify({
        "message": "Status updated successfully"
    })