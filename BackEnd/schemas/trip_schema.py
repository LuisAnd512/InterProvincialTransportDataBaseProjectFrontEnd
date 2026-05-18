from marshmallow import fields

from extensions import ma

from models.trip import Trip

from schemas.route_schema import RouteSchema
from schemas.bus_schema import BusSchema
from schemas.driver_schema import DriverSchema


class TripSchema(ma.SQLAlchemyAutoSchema):

    route = fields.Nested(
        RouteSchema
    )

    bus = fields.Nested(
        BusSchema,
        only=(
            "bus_id",
            "license_plate",
            "model"
        )
    )

    driver = fields.Nested(
        DriverSchema,
        only=(
            "driver_id",
            "full_name"
        )
    )

    class Meta:
        model = Trip
        load_instance = True