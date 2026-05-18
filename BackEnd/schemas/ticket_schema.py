from extensions import ma
from models.ticket import Ticket
from schemas.trip_schema import TripSchema
from schemas.passenger_schema import PassengerSchema
from marshmallow import fields

class TicketSchema(ma.SQLAlchemyAutoSchema):

    trip = fields.Nested(
        TripSchema,
        only=("trip_id",)
    )

    passenger = fields.Nested(
        PassengerSchema,
        only=("passenger_id", "full_name")
    )

    class Meta:
        model = Ticket
        load_instance = True