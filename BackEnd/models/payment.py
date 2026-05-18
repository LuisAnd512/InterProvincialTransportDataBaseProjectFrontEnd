from extensions import db
from models.enums import (
    PaymentMethod,
    PaymentStatus
)

class Payment(db.Model):

    __tablename__ = 'payment'

    payment_id = db.Column(
        db.Integer,
        primary_key=True
    )

    ticket_id = db.Column(
        db.Integer,
        db.ForeignKey('ticket.ticket_id'),
        unique=True,
        nullable=False
    )

    amount = db.Column(
        db.Numeric(10, 2),
        nullable=False
    )

    payment_method = db.Column(
        db.Enum(PaymentMethod),
        nullable=False
    )

    payment_datetime = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    status = db.Column(
        db.Enum(PaymentStatus),
        nullable=False,
        default=PaymentStatus.completed
    )

    ticket = db.relationship(
        'Ticket',
        back_populates='payment'
    )