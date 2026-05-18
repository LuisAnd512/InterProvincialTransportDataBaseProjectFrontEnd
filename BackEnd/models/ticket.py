from extensions import db
from models.enums import TicketStatus


class Ticket(db.Model):

    __tablename__ = 'ticket'

    ticket_id = db.Column(
        db.Integer,
        primary_key=True
    )

    trip_id = db.Column(
        db.Integer,
        db.ForeignKey('trip.trip_id'),
        nullable=False
    )

    passenger_id = db.Column(
        db.Integer,
        db.ForeignKey('passenger.passenger_id'),
        nullable=False
    )

    seat_number = db.Column(
        db.String(5),
        nullable=False
    )

    purchase_datetime = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    price = db.Column(
        db.Numeric(10, 2),
        nullable=False
    )

    status = db.Column(
        db.Enum(TicketStatus),
        nullable=False,
        default=TicketStatus.booked
    )

    trip = db.relationship(
        'Trip',
        back_populates='tickets'
    )

    passenger = db.relationship(
        'Passenger',
        back_populates='tickets'
    )

    payment = db.relationship(
        'Payment',
        back_populates='ticket',
        uselist=False
    )

    __table_args__ = (
        db.UniqueConstraint(
            'trip_id',
            'seat_number'
        ),
    )