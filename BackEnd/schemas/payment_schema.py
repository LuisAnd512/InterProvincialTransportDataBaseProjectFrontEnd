from extensions import ma
from models.payment import Payment
from schemas.ticket_schema import TicketSchema
from marshmallow import fields

class PaymentSchema(ma.SQLAlchemyAutoSchema):

    ticket = fields.Nested(
        TicketSchema,
        only=("ticket_id", "seat_number")
    )

    class Meta:
        model = Payment
        load_instance = True