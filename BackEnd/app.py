from flask import Flask
from config import Config
from extensions import db, ma, cors
from flask_cors import CORS
from marshmallow import fields, ValidationError

import models

from routes.passengers import passenger_bp
from routes.buses import bus_bp
from routes.drivers import driver_bp
from routes.terminals import terminal_bp
from routes.routes import route_bp
from routes.trips import trip_bp
from routes.tickets import ticket_bp
from routes.payments import payment_bp
from flask_jwt_extended import JWTManager

from routes.auth import auth_bp
from routes.public import public_bp



app = Flask(__name__)

CORS(app)

app.config.from_object(Config)
app.config['JWT_SECRET_KEY'] = 'SUPER_SECRET_KEY'

jwt = JWTManager(app)

db.init_app(app)
ma.init_app(app)
cors.init_app(app)

app.register_blueprint(passenger_bp)
app.register_blueprint(bus_bp)
app.register_blueprint(driver_bp)
app.register_blueprint(terminal_bp)
app.register_blueprint(route_bp)
app.register_blueprint(trip_bp)
app.register_blueprint(ticket_bp)
app.register_blueprint(payment_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(public_bp)

# Create tables
with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)