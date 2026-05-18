from extensions import ma
from models.bus import Bus
from marshmallow import fields, ValidationError

class BusSchema(ma.SQLAlchemyAutoSchema):

    class Meta:
        model = Bus
        load_instance = True