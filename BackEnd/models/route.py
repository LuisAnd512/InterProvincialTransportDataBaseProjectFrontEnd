from extensions import db

class Route(db.Model):

    __tablename__ = 'route'

    route_id = db.Column(
        db.Integer,
        primary_key=True
    )

    origin_terminal_id = db.Column(
        db.Integer,
        db.ForeignKey('terminal.terminal_id'),
        nullable=False
    )

    destination_terminal_id = db.Column(
        db.Integer,
        db.ForeignKey('terminal.terminal_id'),
        nullable=False
    )

    distance_km = db.Column(
        db.Numeric(8, 2),
        nullable=False
    )

    estimated_duration_min = db.Column(
        db.Integer,
        nullable=False
    )

    base_price = db.Column(
        db.Numeric(10, 2),
        nullable=False
    )

    origin_terminal = db.relationship(
        'Terminal',
        foreign_keys=[origin_terminal_id]
    )

    destination_terminal = db.relationship(
        'Terminal',
        foreign_keys=[destination_terminal_id]
    )

    trips = db.relationship(
        'Trip',
        back_populates='route',
        lazy=True
    )