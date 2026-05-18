from extensions import db


class Terminal(db.Model):

    __tablename__ = 'terminal'

    terminal_id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    city = db.Column(
        db.String(100),
        nullable=False
    )

    province = db.Column(
        db.String(100),
        nullable=False
    )

    address = db.Column(
        db.String(200)
    )