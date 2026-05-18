from extensions import db
from models.enums import DriverStatus



class Driver(db.Model):

    __tablename__ = 'driver'

    driver_id = db.Column(
        db.Integer,
        primary_key=True
    )

    full_name = db.Column(
        db.String(100),
        nullable=False
    )

    license_number = db.Column(
        db.String(30),
        unique=True,
        nullable=False
    )

    phone = db.Column(
        db.String(20)
    )

    hire_date = db.Column(
        db.Date,
        nullable=False
    )

    status = db.Column(
        db.Enum(DriverStatus),
        nullable=False,
        default=DriverStatus.active
    )

    trips = db.relationship(
        'Trip',
        back_populates='driver',
        lazy=True
    )