from extensions import db
from models.enums import BusStatus


class Bus(db.Model):

    __tablename__ = 'bus'

    bus_id = db.Column(
        db.Integer,
        primary_key=True
    )

    license_plate = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    model = db.Column(
        db.String(50),
        nullable=False
    )

    capacity = db.Column(
        db.Integer,
        nullable=False
    )

    status = db.Column(
        db.Enum(BusStatus),
        nullable=False,
        default=BusStatus.active
    )

    trips = db.relationship(
        'Trip',
        back_populates='bus',
        lazy=True
    )