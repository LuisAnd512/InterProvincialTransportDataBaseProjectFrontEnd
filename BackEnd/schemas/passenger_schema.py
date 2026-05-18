from extensions import ma
from models.passenger import Passenger

class PassengerSchema(ma.SQLAlchemyAutoSchema):

    class Meta:
        model = Passenger
        load_instance = True