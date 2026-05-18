from extensions import ma
from models.driver import Driver

class DriverSchema(ma.SQLAlchemyAutoSchema):

    class Meta:
        model = Driver
        load_instance = True