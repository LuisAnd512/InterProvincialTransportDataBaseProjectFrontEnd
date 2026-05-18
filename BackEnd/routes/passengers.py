from flask import Blueprint, jsonify, request
from models.passenger import Passenger
from schemas.passenger_schema import PassengerSchema
from extensions import db

passenger_bp = Blueprint(
    'passenger_bp',
    __name__
)

passenger_schema = PassengerSchema()
passengers_schema = PassengerSchema(many=True)

@passenger_bp.route('/passengers', methods=['GET'])
def get_passengers():

    passengers = Passenger.query.all()

    return jsonify(
        passengers_schema.dump(passengers)
    )

@passenger_bp.route('/passengers/<int:id>', methods=['GET'])
def get_passenger(id):

    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({
            "message": "Passenger not found"
        }), 404

    return jsonify(
        passenger_schema.dump(passenger)
    )


@passenger_bp.route('/passengers', methods=['POST'])
def create_passenger():

    data = request.json

    new_passenger = Passenger(
        identification_number=data['identification_number'],
        full_name=data['full_name'],
        email=data['email'],
        phone=data.get('phone')
    )

    db.session.add(new_passenger)
    db.session.commit()

    return jsonify(
        passenger_schema.dump(new_passenger)
    ), 201

@passenger_bp.route('/passengers/<int:id>', methods=['PUT'])
def update_passenger(id):
    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({
            "message": "Passenger not found"
        }), 404

    data = request.json

    passenger.identification_number = data.get(
        'identification_number',
        passenger.identification_number
    )
    passenger.full_name = data.get(
        'full_name',
        passenger.full_name
    )
    passenger.email = data.get(
        'email',
        passenger.email
    )
    passenger.phone = data.get(
        'phone',
        passenger.phone
    )

    db.session.commit()

    return jsonify(
        passenger_schema.dump(passenger)
    )

@passenger_bp.route('/passengers/<int:id>', methods=['DELETE'])
def delete_passenger(id):

    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({
            "message": "Passenger not found"
        }), 404

    db.session.delete(passenger)
    db.session.commit()

    return jsonify({
        "message": "Passenger deleted successfully"
    })