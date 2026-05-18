from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from werkzeug.security import generate_password_hash
from werkzeug.security import check_password_hash

from extensions import db

from models.passenger import Passenger


auth_bp = Blueprint(
    'auth_bp',
    __name__
)


@auth_bp.route('/auth/register', methods=['POST'])
def register():

    data = request.json

    existing = Passenger.query.filter_by(
        email=data['email']
    ).first()

    if existing:
        return jsonify({
            'message': 'Email already exists'
        }), 400

    passenger = Passenger(
        identification_number=data['identification_number'],
        full_name=data['full_name'],
        email=data['email'],
        phone=data.get('phone'),
        password_hash=generate_password_hash(
            data['password']
        )
    )

    db.session.add(passenger)

    db.session.commit()

    return jsonify({
        'message': 'Account created successfully'
    }), 201


@auth_bp.route('/auth/login', methods=['POST'])
def login():

    data = request.json

    passenger = Passenger.query.filter_by(
        email=data['email']
    ).first()

    if not passenger:
        return jsonify({
            'message': 'Invalid credentials'
        }), 401

    if not check_password_hash(
        passenger.password_hash,
        data['password']
    ):
        return jsonify({
            'message': 'Invalid credentials'
        }), 401

    token = create_access_token(
        identity=str(passenger.passenger_id)
    )

    return jsonify({
        'token': token,
        'passenger': {
            'passenger_id': passenger.passenger_id,
            'full_name': passenger.full_name,
            'email': passenger.email
        }
    })


@auth_bp.route('/auth/me', methods=['GET'])
@jwt_required()
def me():

    passenger_id = get_jwt_identity()

    passenger = Passenger.query.get(passenger_id)

    return jsonify({
        'passenger_id': passenger.passenger_id,
        'full_name': passenger.full_name,
        'email': passenger.email,
        'phone': passenger.phone
    })