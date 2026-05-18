from flask import Blueprint, jsonify, request
from datetime import datetime

from extensions import db
from models.driver import Driver
from models.enums import DriverStatus
from schemas.driver_schema import DriverSchema

driver_bp = Blueprint('driver_bp', __name__)

driver_schema = DriverSchema()
drivers_schema = DriverSchema(many=True)


@driver_bp.route('/drivers', methods=['GET'])
def get_drivers():

    drivers = Driver.query.all()

    return jsonify(
        drivers_schema.dump(drivers)
    )


@driver_bp.route('/drivers/<int:id>', methods=['GET'])
def get_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({
            "message": "Driver not found"
        }), 404

    return jsonify(
        driver_schema.dump(driver)
    )


@driver_bp.route('/drivers', methods=['POST'])
def create_driver():

    data = request.json

    try:

        new_driver = Driver(
            full_name=data['full_name'],
            license_number=data['license_number'],
            phone=data.get('phone'),
            hire_date=datetime.strptime(
                data['hire_date'],
                '%Y-%m-%d'
            ).date(),
            status=DriverStatus(
                data.get('status', 'active')
            )
        )

        db.session.add(new_driver)
        db.session.commit()

        return jsonify(
            driver_schema.dump(new_driver)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating driver",
            "error": str(e)
        }), 400


@driver_bp.route('/drivers/<int:id>', methods=['PUT'])
def update_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({
            "message": "Driver not found"
        }), 404

    data = request.json

    driver.full_name = data.get(
        'full_name',
        driver.full_name
    )

    driver.license_number = data.get(
        'license_number',
        driver.license_number
    )

    driver.phone = data.get(
        'phone',
        driver.phone
    )

    if 'hire_date' in data:

        driver.hire_date = datetime.strptime(
            data['hire_date'],
            '%Y-%m-%d'
        ).date()

    if 'status' in data:

        driver.status = DriverStatus(
            data['status']
        )

    db.session.commit()

    return jsonify({
        "message": "Driver updated successfully"
    })


@driver_bp.route('/drivers/<int:id>', methods=['DELETE'])
def delete_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({
            "message": "Driver not found"
        }), 404

    db.session.delete(driver)
    db.session.commit()

    return jsonify({
        "message": "Driver deleted successfully"
    })

@driver_bp.route('/drivers/<int:id>/status', methods=['PATCH'])
def update_driver_status(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({
            "message": "Driver not found"
        }), 404

    data = request.json

    try:

        driver.status = DriverStatus(data['status'])

    except Exception as e:

        return jsonify({
            "message": "Invalid status",
            "error": str(e)
        }), 400

    error = db.session.commit()

    if error:
        return error

    return jsonify({
        "message": "Driver status updated"
    })