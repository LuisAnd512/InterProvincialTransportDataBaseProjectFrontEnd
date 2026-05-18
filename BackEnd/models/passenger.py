from extensions import db


class Passenger(db.Model):

    __tablename__ = 'passenger'

    

    passenger_id = db.Column(
        db.Integer,
        primary_key=True
    )

    identification_number = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    full_name = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    phone = db.Column(
        db.String(20)
    )

    password_hash = db.Column(
        db.String(255),
        nullable=False
    )

    is_active = db.Column(
        db.Boolean,
        default=True
    )
    
    registration_date = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    tickets = db.relationship(
        'Ticket',
        back_populates='passenger',
        lazy=True
    )