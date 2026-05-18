from flask import Blueprint, jsonify, request

from extensions import db

from models.ticket import Ticket
from models.trip import Trip
from models.passenger import Passenger

from models.enums import (
    TicketStatus,
    TripStatus
)

from schemas.ticket_schema import TicketSchema

ticket_bp = Blueprint('ticket_bp', __name__)

ticket_schema = TicketSchema()
tickets_schema = TicketSchema(many=True)


@ticket_bp.route('/tickets', methods=['GET'])
def get_tickets():

    tickets = Ticket.query.all()

    return jsonify(
        tickets_schema.dump(tickets)
    )


@ticket_bp.route('/tickets/<int:id>', methods=['GET'])
def get_ticket(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({
            "message": "Ticket not found"
        }), 404

    return jsonify(
        ticket_schema.dump(ticket)
    )


@ticket_bp.route('/tickets', methods=['POST'])
def create_ticket():

    data = request.json

    trip = db.session.get(
        Trip,
        data['trip_id']
    )

    if not trip:
        return jsonify({
            "message": "Trip not found"
        }), 404

    passenger = db.session.get(
        Passenger,
        data['passenger_id']
    )

    if not passenger:
        return jsonify({
            "message": "Passenger not found"
        }), 404

    if trip.status == TripStatus.cancelled:
        return jsonify({
            "message": "Cannot buy tickets for cancelled trip"
        }), 400

    ticket_count = Ticket.query.filter_by(
        trip_id=trip.trip_id
    ).count()

    if ticket_count >= trip.bus.capacity:
        return jsonify({
            "message": "Bus capacity exceeded"
        }), 400

    existing_seat = Ticket.query.filter_by(
        trip_id=trip.trip_id,
        seat_number=data['seat_number']
    ).first()

    if existing_seat:
        return jsonify({
            "message": "Seat already taken"
        }), 400

    try:

        new_ticket = Ticket(
            trip_id=data['trip_id'],
            passenger_id=data['passenger_id'],
            seat_number=data['seat_number'],
            price=data['price'],
            status=TicketStatus(
                data.get('status', 'booked')
            )
        )

        db.session.add(new_ticket)
        db.session.commit()

        return jsonify(
            ticket_schema.dump(new_ticket)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating ticket",
            "error": str(e)
        }), 400


@ticket_bp.route('/tickets/<int:id>', methods=['PUT'])
def update_ticket(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({
            "message": "Ticket not found"
        }), 404

    data = request.json

    if 'seat_number' in data:

        existing_seat = Ticket.query.filter_by(
            trip_id=ticket.trip_id,
            seat_number=data['seat_number']
        ).first()

        if existing_seat and existing_seat.ticket_id != ticket.ticket_id:
            return jsonify({
                "message": "Seat already taken"
            }), 400

        ticket.seat_number = data['seat_number']

    ticket.price = data.get(
        'price',
        ticket.price
    )

    if 'status' in data:

        ticket.status = TicketStatus(
            data['status']
        )

    db.session.commit()

    return jsonify({
        "message": "Ticket updated successfully"
    })


@ticket_bp.route('/tickets/<int:id>', methods=['DELETE'])
def delete_ticket(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({
            "message": "Ticket not found"
        }), 404

    db.session.delete(ticket)
    db.session.commit()

    return jsonify({
        "message": "Ticket deleted successfully"
    })


@ticket_bp.route('/tickets/<int:id>/status', methods=['PATCH'])
def update_ticket_status(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({
            "message": "Ticket not found"
        }), 404

    data = request.json

    try:

        ticket.status = TicketStatus(data['status'])

    except Exception as e:

        return jsonify({
            "message": "Invalid status",
            "error": str(e)
        }), 400

    error = db.session.commit()

    if error:
        return error

    return jsonify({
        "message": "Ticket status updated"
    })