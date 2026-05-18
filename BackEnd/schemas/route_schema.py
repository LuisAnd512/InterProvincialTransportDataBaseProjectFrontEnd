from marshmallow import fields

from extensions import ma

from models.route import Route

from schemas.terminal_schema import (
    TerminalSchema
)


class RouteSchema(ma.SQLAlchemyAutoSchema):

    origin_terminal = fields.Nested(
        TerminalSchema,
        only=(
            "terminal_id",
            "name",
            "city",
            "province"
        )
    )

    destination_terminal = fields.Nested(
        TerminalSchema,
        only=(
            "terminal_id",
            "name",
            "city",
            "province"
        )
    )

    class Meta:
        model = Route
        load_instance = True