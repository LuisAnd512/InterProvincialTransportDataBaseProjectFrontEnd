from extensions import db
from models.enums import TripStatus


class Trip(db.Model):

    __tablename__ = 'trip'

    trip_id = db.Column(
        db.Integer,
        primary_key=True
    )

    route_id = db.Column(
        db.Integer,
        db.ForeignKey('route.route_id'),
        nullable=False
    )

    bus_id = db.Column(
        db.Integer,
        db.ForeignKey('bus.bus_id'),
        nullable=False
    )

    driver_id = db.Column(
        db.Integer,
        db.ForeignKey('driver.driver_id'),
        nullable=False
    )

    departure_datetime = db.Column(
        db.DateTime,
        nullable=False
    )

    arrival_datetime = db.Column(
        db.DateTime,
        nullable=False
    )

    status = db.Column(
        db.Enum(TripStatus),
        nullable=False,
        default=TripStatus.scheduled
    )

    route = db.relationship(
        'Route',
        back_populates='trips'
    )

    bus = db.relationship(
        'Bus',
        back_populates='trips'
    )

    driver = db.relationship(
        'Driver',
        back_populates='trips'
    )

    tickets = db.relationship(
        'Ticket',
        back_populates='trip',
        lazy=True
    )