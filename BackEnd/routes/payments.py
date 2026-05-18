from flask import Blueprint, jsonify, request

from extensions import db

from models.payment import Payment
from models.ticket import Ticket

from models.enums import (
    PaymentMethod,
    PaymentStatus
)

from schemas.payment_schema import PaymentSchema

payment_bp = Blueprint('payment_bp', __name__)

payment_schema = PaymentSchema()
payments_schema = PaymentSchema(many=True)


@payment_bp.route('/payments', methods=['GET'])
def get_payments():

    payments = Payment.query.all()

    return jsonify(
        payments_schema.dump(payments)
    )


@payment_bp.route('/payments/<int:id>', methods=['GET'])
def get_payment(id):

    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({
            "message": "Payment not found"
        }), 404

    return jsonify(
        payment_schema.dump(payment)
    )


@payment_bp.route('/payments', methods=['POST'])
def create_payment():

    data = request.json

    ticket = db.session.get(
        Ticket,
        data['ticket_id']
    )

    if not ticket:
        return jsonify({
            "message": "Ticket not found"
        }), 404

    existing_payment = Payment.query.filter_by(
        ticket_id=ticket.ticket_id
    ).first()

    if existing_payment:
        return jsonify({
            "message": "Ticket already has payment"
        }), 400

    try:

        new_payment = Payment(
            ticket_id=data['ticket_id'],
            amount=data['amount'],
            payment_method=PaymentMethod(
                data['payment_method']
            ),
            status=PaymentStatus(
                data.get('status', 'completed')
            )
        )

        db.session.add(new_payment)
        db.session.commit()

        return jsonify(
            payment_schema.dump(new_payment)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating payment",
            "error": str(e)
        }), 400


@payment_bp.route('/payments/<int:id>', methods=['PUT'])
def update_payment(id):

    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({
            "message": "Payment not found"
        }), 404

    data = request.json

    payment.amount = data.get(
        'amount',
        payment.amount
    )

    if 'payment_method' in data:

        payment.payment_method = PaymentMethod(
            data['payment_method']
        )

    if 'status' in data:

        payment.status = PaymentStatus(
            data['status']
        )

    db.session.commit()

    return jsonify({
        "message": "Payment updated successfully"
    })


@payment_bp.route('/payments/<int:id>', methods=['DELETE'])
def delete_payment(id):

    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({
            "message": "Payment not found"
        }), 404

    db.session.delete(payment)
    db.session.commit()

    return jsonify({
        "message": "Payment deleted successfully"
    })

@payment_bp.route('/payments/<int:id>/status', methods=['PATCH'])
def update_payment_status(id):

    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({
            "message": "Payment not found"
        }), 404

    data = request.json

    try:

        payment.status = PaymentStatus(data['status'])

    except Exception as e:

        return jsonify({
            "message": "Invalid status",
            "error": str(e)
        }), 400

    error = db.session.commit()

    if error:
        return error

    return jsonify({
        "message": "Payment status updated"
    })