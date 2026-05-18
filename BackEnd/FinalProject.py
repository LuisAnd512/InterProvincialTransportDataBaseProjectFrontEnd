from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_marshmallow.sqla import SQLAlchemyAutoSchema
from marshmallow import fields, ValidationError
from sqlalchemy.exc import IntegrityError
from datetime import datetime
import enum

# ──────────────────────────────────────────────
# CONFIGURACIÓN
# ──────────────────────────────────────────────

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:root@localhost:3306/finalproject'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ──────────────────────────────────────────────
# ENUMS
# ──────────────────────────────────────────────

class BusStatus(enum.Enum):
    active = 'active'
    maintenance = 'maintenance'
    retired = 'retired'


class DriverStatus(enum.Enum):
    active = 'active'
    inactive = 'inactive'


class TripStatus(enum.Enum):
    scheduled = 'scheduled'
    in_progress = 'in_progress'
    completed = 'completed'
    cancelled = 'cancelled'


class TicketStatus(enum.Enum):
    booked = 'booked'
    cancelled = 'cancelled'
    used = 'used'


class PaymentMethod(enum.Enum):
    cash = 'cash'
    credit_card = 'credit_card'
    debit_card = 'debit_card'
    transfer = 'transfer'


class PaymentStatus(enum.Enum):
    completed = 'completed'
    failed = 'failed'
    refunded = 'refunded'

# ──────────────────────────────────────────────
# MODELOS
# ──────────────────────────────────────────────

class Passenger(db.Model):
    __tablename__ = 'passenger'

    passenger_id = db.Column(db.Integer, primary_key=True)
    identification_number = db.Column(db.String(20), unique=True, nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    phone = db.Column(db.String(20))
    registration_date = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    tickets = db.relationship('Ticket', backref='passenger', lazy=True)


class Terminal(db.Model):
    __tablename__ = 'terminal'

    terminal_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    city = db.Column(db.String(100), nullable=False)
    province = db.Column(db.String(100), nullable=False)
    address = db.Column(db.String(200))


class Route(db.Model):
    __tablename__ = 'route'

    route_id = db.Column(db.Integer, primary_key=True)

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

    distance_km = db.Column(db.Numeric(8, 2), nullable=False)
    estimated_duration_min = db.Column(db.Integer, nullable=False)
    base_price = db.Column(db.Numeric(10, 2), nullable=False)

    trips = db.relationship('Trip', backref='route', lazy=True)


class Bus(db.Model):
    __tablename__ = 'bus'

    bus_id = db.Column(db.Integer, primary_key=True)
    license_plate = db.Column(db.String(20), unique=True, nullable=False)
    model = db.Column(db.String(50), nullable=False)
    capacity = db.Column(db.Integer, nullable=False)

    status = db.Column(
        db.Enum(BusStatus),
        nullable=False,
        default=BusStatus.active
    )

    trips = db.relationship('Trip', backref='bus', lazy=True)


class Driver(db.Model):
    __tablename__ = 'driver'

    driver_id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(100), nullable=False)
    license_number = db.Column(db.String(30), unique=True, nullable=False)
    phone = db.Column(db.String(20))
    hire_date = db.Column(db.Date, nullable=False)

    status = db.Column(
        db.Enum(DriverStatus),
        nullable=False,
        default=DriverStatus.active
    )

    trips = db.relationship('Trip', backref='driver', lazy=True)


class Trip(db.Model):
    __tablename__ = 'trip'

    trip_id = db.Column(db.Integer, primary_key=True)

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

    departure_datetime = db.Column(db.DateTime, nullable=False)
    arrival_datetime = db.Column(db.DateTime, nullable=False)

    status = db.Column(
        db.Enum(TripStatus),
        nullable=False,
        default=TripStatus.scheduled
    )

    tickets = db.relationship('Ticket', backref='trip', lazy=True)


class Ticket(db.Model):
    __tablename__ = 'ticket'

    ticket_id = db.Column(db.Integer, primary_key=True)

    trip_id = db.Column(
        db.Integer,
        db.ForeignKey('trip.trip_id'),
        nullable=False
    )

    passenger_id = db.Column(
        db.Integer,
        db.ForeignKey('passenger.passenger_id'),
        nullable=False
    )

    seat_number = db.Column(db.String(5), nullable=False)

    purchase_datetime = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    price = db.Column(db.Numeric(10, 2), nullable=False)

    status = db.Column(
        db.Enum(TicketStatus),
        nullable=False,
        default=TicketStatus.booked
    )

    payment = db.relationship('Payment', backref='ticket', uselist=False)

    __table_args__ = (
        db.UniqueConstraint('trip_id', 'seat_number'),
    )


class Payment(db.Model):
    __tablename__ = 'payment'

    payment_id = db.Column(db.Integer, primary_key=True)

    ticket_id = db.Column(
        db.Integer,
        db.ForeignKey('ticket.ticket_id'),
        unique=True,
        nullable=False
    )

    amount = db.Column(db.Numeric(10, 2), nullable=False)

    payment_method = db.Column(
        db.Enum(PaymentMethod),
        nullable=False
    )

    payment_datetime = db.Column(
        db.DateTime,
        nullable=False,
        server_default=db.func.current_timestamp()
    )

    status = db.Column(
        db.Enum(PaymentStatus),
        nullable=False,
        default=PaymentStatus.completed
    )

# ──────────────────────────────────────────────
# CREAR TABLAS
# ──────────────────────────────────────────────

with app.app_context():
    db.create_all()

# ──────────────────────────────────────────────
# SCHEMAS
# ──────────────────────────────────────────────

class PassengerSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Passenger
        load_instance = True


class TerminalSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Terminal
        load_instance = True


class RouteSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Route
        load_instance = True


class BusSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Bus
        load_instance = True


class DriverSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Driver
        load_instance = True


class TripSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Trip
        load_instance = True


class TicketSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Ticket
        load_instance = True


class PaymentSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Payment
        load_instance = True

# ──────────────────────────────────────────────
# INSTANCIAS DE SCHEMAS
# ──────────────────────────────────────────────

passenger_schema = PassengerSchema()
passengers_schema = PassengerSchema(many=True)

terminal_schema = TerminalSchema()
terminals_schema = TerminalSchema(many=True)

route_schema = RouteSchema()
routes_schema = RouteSchema(many=True)

bus_schema = BusSchema()
buses_schema = BusSchema(many=True)

driver_schema = DriverSchema()
drivers_schema = DriverSchema(many=True)

trip_schema = TripSchema()
trips_schema = TripSchema(many=True)

ticket_schema = TicketSchema()
tickets_schema = TicketSchema(many=True)

payment_schema = PaymentSchema()
payments_schema = PaymentSchema(many=True)


def commit_data():
    try:
        db.session.commit()
        return None

    except IntegrityError as e:
        db.session.rollback()
        return jsonify({
            "message": "Database integrity error",
            "error": str(e.orig)
        }), 400

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "message": "Unexpected error",
            "error": str(e)
        }), 500

# ──────────────────────────────────────────────
# PASSENGERS
# ──────────────────────────────────────────────

# curl.exe --header "Content-Type: application/json" --request POST --data '{\"name\":\"Author\",\"specialisation\":\"Python\"}' http://127.0.0.1:5000/passengers
@app.route('/passengers', methods=['GET'])
def get_passengers():
    passengers = Passenger.query.all()
    return jsonify(passengers_schema.dump(passengers))
# curl.exe -v http://127.0.0.1:5000/passengers

@app.route('/passengers/<int:id>', methods=['GET'])
def get_passenger(id):
    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({"message": "Passenger not found"}), 404

    return jsonify(passenger_schema.dump(passenger))
# curl.exe -v http://127.0.0.1:5000/passengers/1

@app.route('/passengers', methods=['POST'])
def create_passenger():

    try:
        data = request.json
        new_passenger = passenger_schema.load(data)

    except ValidationError as err:
        return jsonify(err.messages), 400

    db.session.add(new_passenger)

    error = commit_data()

    if error:
        return error

    return jsonify(passenger_schema.dump(new_passenger)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/passengers -Method POST -ContentType "application/json" -Body '{"identification_number":"12345","full_name":"John Doe","email":"john.doe@example.com","phone":"1234567890"}'

@app.route('/passengers/<int:id>', methods=['PUT'])
def update_passenger(id):

    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({"message": "Passenger not found"}), 404

    data = request.json

    passenger.identification_number = data.get(
        'identification_number',
        passenger.identification_number
    )

    passenger.full_name = data.get(
        'full_name',
        passenger.full_name
    )

    passenger.email = data.get(
        'email',
        passenger.email
    )

    passenger.phone = data.get(
        'phone',
        passenger.phone
    )

    error = commit_data()

    if error:
        return error

    return jsonify({"message": "Passenger updated successfully"})
# Invoke-RestMethod -Uri http://127.0.0.1:5000/passengers/1 -Method PUT -ContentType "application/json" -Body '{"email":"john.doe.updated@example.com"}'

@app.route('/passengers/<int:id>', methods=['DELETE'])
def delete_passenger(id):

    passenger = db.session.get(Passenger, id)

    if not passenger:
        return jsonify({"message": "Passenger not found"}), 404

    db.session.delete(passenger)

    error = commit_data()

    if error:
        return error

    return jsonify({"message": "Passenger deleted successfully"})
# Invoke-RestMethod -Uri http://127.0.0.1:5000/passengers/1 -Method DELETE


# ──────────────────────────────────────────────
# BUSES
# ──────────────────────────────────────────────

@app.route('/buses', methods=['GET'])
def get_buses():
    buses = Bus.query.all()
    return jsonify(buses_schema.dump(buses))
# curl.exe -v http://127.0.0.1:5000/buses


@app.route('/buses/<int:id>', methods=['GET'])
def get_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({"message": "Bus not found"}), 404

    return jsonify(bus_schema.dump(bus))
# curl.exe -v http://127.0.0.1:5000/buses/1

@app.route('/buses', methods=['POST'])
def create_bus():

    data = request.json

    try:
        new_bus = Bus(
            license_plate=data['license_plate'],
            model=data['model'],
            capacity=data['capacity'],
            status=BusStatus(data.get('status', 'active'))
        )

    except Exception as e:
        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_bus)

    error = commit_data()

    if error:
        return error

    return jsonify(bus_schema.dump(new_bus)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/buses -Method POST -ContentType "application/json" -Body '{"license_plate":"ABC123","model":"Model X","capacity":50,"status":"active"}'

@app.route('/buses/<int:id>', methods=['PUT'])
def update_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({"message": "Bus not found"}), 404

    data = request.json

    bus.license_plate = data.get(
        'license_plate',
        bus.license_plate
    )

    bus.model = data.get(
        'model',
        bus.model
    )

    bus.capacity = data.get(
        'capacity',
        bus.capacity
    )

    if 'status' in data:
        bus.status = BusStatus(data['status'])

    error = commit_data()

    if error:
        return error

    return jsonify({"message": "Bus updated successfully"})
# Invoke-RestMethod -Uri http://127.0.0.1:5000/buses/1 -Method PUT -ContentType "application/json" -Body '{"license_plate":"XYZ789","model":"Model Y","capacity":60,"status":"retired"}'

@app.route('/buses/<int:id>', methods=['DELETE'])
def delete_bus(id):

    bus = db.session.get(Bus, id)

    if not bus:
        return jsonify({"message": "Bus not found"}), 404

    db.session.delete(bus)

    error = commit_data()

    if error:
        return error

    return jsonify({"message": "Bus deleted successfully"})
# Invoke-RestMethod -Uri http://127.0.0.1:5000/buses/1 -Method DELETE


# ──────────────────────────────────────────────
# DRIVERS
# ──────────────────────────────────────────────

@app.route('/drivers', methods=['GET'])
def get_drivers():

    drivers = Driver.query.all()

    return jsonify(drivers_schema.dump(drivers))
# curl.exe -v http://127.0.0.1:5000/drivers


@app.route('/drivers/<int:id>', methods=['GET'])
def get_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({"message": "Driver not found"}), 404

    return jsonify(driver_schema.dump(driver))
# curl.exe -v http://127.0.0.1:5000/drivers/1


@app.route('/drivers', methods=['POST'])
def create_driver():

    data = request.json

    try:

        new_driver = Driver(
            full_name=data['full_name'],
            license_number=data['license_number'],
            phone=data.get('phone'),
            hire_date=datetime.strptime(
                data['hire_date'],
                '%Y-%m-%d'
            ).date(),
            status=DriverStatus(
                data.get('status', 'active')
            )
        )

    except Exception as e:

        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_driver)

    error = commit_data()

    if error:
        return error

    return jsonify(driver_schema.dump(new_driver)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/drivers -Method POST -ContentType "application/json" -Body '{"full_name":"Carlos Mendoza","license_number":"LIC12345","phone":"0987654321","hire_date":"2024-01-15","status":"active"}'


@app.route('/drivers/<int:id>', methods=['PUT'])
def update_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({"message": "Driver not found"}), 404

    data = request.json

    driver.full_name = data.get(
        'full_name',
        driver.full_name
    )

    driver.license_number = data.get(
        'license_number',
        driver.license_number
    )

    driver.phone = data.get(
        'phone',
        driver.phone
    )

    if 'hire_date' in data:

        driver.hire_date = datetime.strptime(
            data['hire_date'],
            '%Y-%m-%d'
        ).date()

    if 'status' in data:

        driver.status = DriverStatus(
            data['status']
        )

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Driver updated successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/drivers/1 -Method PUT -ContentType "application/json" -Body '{"status":"inactive"}'


@app.route('/drivers/<int:id>', methods=['DELETE'])
def delete_driver(id):

    driver = db.session.get(Driver, id)

    if not driver:
        return jsonify({"message": "Driver not found"}), 404

    db.session.delete(driver)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Driver deleted successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/drivers/2 -Method DELETE


# ──────────────────────────────────────────────
# TERMINALS
# ──────────────────────────────────────────────

@app.route('/terminals', methods=['GET'])
def get_terminals():

    terminals = Terminal.query.all()

    return jsonify(terminals_schema.dump(terminals))
# curl.exe -v http://127.0.0.1:5000/terminals


@app.route('/terminals/<int:id>', methods=['GET'])
def get_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({"message": "Terminal not found"}), 404

    return jsonify(terminal_schema.dump(terminal))
# curl.exe -v http://127.0.0.1:5000/terminals/1


@app.route('/terminals', methods=['POST'])
def create_terminal():

    try:

        data = request.json

        new_terminal = terminal_schema.load(data)

    except ValidationError as err:
        return jsonify(err.messages), 400

    db.session.add(new_terminal)

    error = commit_data()

    if error:
        return error

    return jsonify(terminal_schema.dump(new_terminal)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/terminals -Method POST -ContentType "application/json" -Body '{"name":"Terminal Norte","city":"Quito","province":"Pichincha","address":"Av. Amazonas"}'
# Invoke-RestMethod -Uri http://127.0.0.1:5000/terminals -Method POST -ContentType "application/json" -Body '{"name":"Terminal Sur","city":"Guayaquil","province":"Guayas","address":"Av. 9 de Octubre"}'

@app.route('/terminals/<int:id>', methods=['PUT'])
def update_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({"message": "Terminal not found"}), 404

    data = request.json

    terminal.name = data.get(
        'name',
        terminal.name
    )

    terminal.city = data.get(
        'city',
        terminal.city
    )

    terminal.province = data.get(
        'province',
        terminal.province
    )

    terminal.address = data.get(
        'address',
        terminal.address
    )

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Terminal updated successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/terminals/1 -Method PUT -ContentType "application/json" -Body '{"city":"Guayaquil"}'


@app.route('/terminals/<int:id>', methods=['DELETE'])
def delete_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({"message": "Terminal not found"}), 404

    db.session.delete(terminal)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Terminal deleted successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/terminals/1 -Method DELETE


# ──────────────────────────────────────────────
# ROUTES
# ──────────────────────────────────────────────

@app.route('/routes', methods=['GET'])
def get_routes():

    routes = Route.query.all()

    return jsonify(routes_schema.dump(routes))
# curl.exe -v http://127.0.0.1:5000/routes


@app.route('/routes/<int:id>', methods=['GET'])
def get_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({"message": "Route not found"}), 404

    return jsonify(route_schema.dump(route))
# curl.exe -v http://127.0.0.1:5000/routes/1


@app.route('/routes', methods=['POST'])
def create_route():

    data = request.json

    origin_terminal = db.session.get(
        Terminal,
        data['origin_terminal_id']
    )

    destination_terminal = db.session.get(
        Terminal,
        data['destination_terminal_id']
    )

    if not origin_terminal:
        return jsonify({
            "message": "Origin terminal not found"
        }), 404

    if not destination_terminal:
        return jsonify({
            "message": "Destination terminal not found"
        }), 404

    try:

        new_route = Route(
            origin_terminal_id=data['origin_terminal_id'],
            destination_terminal_id=data['destination_terminal_id'],
            distance_km=data['distance_km'],
            estimated_duration_min=data['estimated_duration_min'],
            base_price=data['base_price']
        )

    except Exception as e:
        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_route)

    error = commit_data()

    if error:
        return error

    return jsonify(route_schema.dump(new_route)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/routes -Method POST -ContentType "application/json" -Body '{"origin_terminal_id":1,"destination_terminal_id":2,"distance_km":120.5,"estimated_duration_min":180,"base_price":12.50}'


@app.route('/routes/<int:id>', methods=['PUT'])
def update_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({"message": "Route not found"}), 404

    data = request.json

    if 'origin_terminal_id' in data:

        origin_terminal = db.session.get(
            Terminal,
            data['origin_terminal_id']
        )

        if not origin_terminal:
            return jsonify({
                "message": "Origin terminal not found"
            }), 404

        route.origin_terminal_id = data['origin_terminal_id']

    if 'destination_terminal_id' in data:

        destination_terminal = db.session.get(
            Terminal,
            data['destination_terminal_id']
        )

        if not destination_terminal:
            return jsonify({
                "message": "Destination terminal not found"
            }), 404

        route.destination_terminal_id = data['destination_terminal_id']

    route.distance_km = data.get(
        'distance_km',
        route.distance_km
    )

    route.estimated_duration_min = data.get(
        'estimated_duration_min',
        route.estimated_duration_min
    )

    route.base_price = data.get(
        'base_price',
        route.base_price
    )

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Route updated successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/routes/1 -Method PUT -ContentType "application/json" -Body '{"base_price":15.75}'


@app.route('/routes/<int:id>', methods=['DELETE'])
def delete_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({"message": "Route not found"}), 404

    db.session.delete(route)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Route deleted successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/routes/1 -Method DELETE


# ──────────────────────────────────────────────
# TRIPS
# ──────────────────────────────────────────────

@app.route('/trips', methods=['GET'])
def get_trips():

    trips = Trip.query.all()

    return jsonify(trips_schema.dump(trips))
# curl.exe -v http://127.0.0.1:5000/trips

@app.route('/trips/<int:id>', methods=['GET'])
def get_trip(id):

    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({"message": "Trip not found"}), 404

    return jsonify(trip_schema.dump(trip))
# curl.exe -v http://127.0.0.1:5000/trips/1

@app.route('/trips', methods=['POST'])
def create_trip():

    data = request.json

    route = db.session.get(Route, data['route_id'])
    bus = db.session.get(Bus, data['bus_id'])
    driver = db.session.get(Driver, data['driver_id'])

    if not route:
        return jsonify({"message": "Route not found"}), 404

    if not bus:
        return jsonify({"message": "Bus not found"}), 404

    if not driver:
        return jsonify({"message": "Driver not found"}), 404

    if bus.status != BusStatus.active:
        return jsonify({"message": "Bus is not active"}), 400

    if driver.status != DriverStatus.active:
        return jsonify({"message": "Driver is not active"}), 400

    try:

        new_trip = Trip(
            route_id=data['route_id'],
            bus_id=data['bus_id'],
            driver_id=data['driver_id'],
            departure_datetime=datetime.fromisoformat(
                data['departure_datetime']
            ),
            arrival_datetime=datetime.fromisoformat(
                data['arrival_datetime']
            ),
            status=TripStatus(data.get('status', 'scheduled'))
        )

    except Exception as e:
        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_trip)

    error = commit_data()

    if error:
        return error

    return jsonify(trip_schema.dump(new_trip)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/trips -Method POST -ContentType "application/json" -Body '{"route_id":1,"bus_id":1,"driver_id":2,"departure_datetime":"2023-10-10T08:00:00","arrival_datetime":"2023-10-10T10:00:00"}'

@app.route('/trips/<int:id>', methods=['PUT'])
def update_trip(id):
    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({"message": "Trip not found"}), 404

    data = request.json

    if 'route_id' in data:

        route = db.session.get(Route, data['route_id'])

        if not route:
            return jsonify({"message": "Route not found"}), 404

        trip.route_id = data['route_id']

    if 'bus_id' in data:

        bus = db.session.get(Bus, data['bus_id'])

        if not bus:
            return jsonify({"message": "Bus not found"}), 404

        if bus.status != BusStatus.active:
            return jsonify({"message": "Bus is not active"}), 400

        trip.bus_id = data['bus_id']

    if 'driver_id' in data:

        driver = db.session.get(Driver, data['driver_id'])

        if not driver:
            return jsonify({"message": "Driver not found"}), 404

        if driver.status != DriverStatus.active:
            return jsonify({"message": "Driver is not active"}), 400

        trip.driver_id = data['driver_id']

    if 'departure_datetime' in data:
        trip.departure_datetime = datetime.fromisoformat(
            data['departure_datetime']
        )

    if 'arrival_datetime' in data:
        trip.arrival_datetime = datetime.fromisoformat(
            data['arrival_datetime']
        )

    if 'status' in data:
        trip.status = TripStatus(data['status'])

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Trip updated successfully"
    })

# Invoke-RestMethod -Uri http://127.0.0.1:5000/trips/1 -Method PUT -ContentType "application/json" -Body '{"status":"cancelled"}'

@app.route('/trips/<int:id>', methods=['DELETE'])
def delete_trip(id):
    trip = db.session.get(Trip, id)

    if not trip:
        return jsonify({"message": "Trip not found"}), 404

    db.session.delete(trip)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Trip deleted successfully"
    })



# ──────────────────────────────────────────────
# TICKETS
# ──────────────────────────────────────────────

@app.route('/tickets', methods=['GET'])
def get_tickets():
    tickets = Ticket.query.all()

    return jsonify(tickets_schema.dump(tickets))

# curl.exe -v http://127.0.0.1:5000/tickets

@app.route('/tickets/<int:id>', methods=['GET'])
def get_ticket(id):
    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({"message": "Ticket not found"}), 404

    return jsonify(ticket_schema.dump(ticket))

# curl.exe -v http://127.0.0.1:5000/tickets/1

@app.route('/tickets', methods=['POST'])
def create_ticket():

    data = request.json

    trip = db.session.get(Trip, data['trip_id'])

    if not trip:
        return jsonify({"message": "Trip not found"}), 404

    passenger = db.session.get(
        Passenger,
        data['passenger_id']
    )

    if not passenger:
        return jsonify({"message": "Passenger not found"}), 404

    if trip.status == TripStatus.cancelled:
        return jsonify({
            "message": "Cannot buy tickets for cancelled trip"
        }), 400

    ticket_count = Ticket.query.filter_by(
        trip_id=trip.trip_id
    ).count()

    if ticket_count >= trip.bus.capacity:
        return jsonify({
            "message": "Bus capacity exceeded"
        }), 400

    try:

        new_ticket = Ticket(
            trip_id=data['trip_id'],
            passenger_id=data['passenger_id'],
            seat_number=data['seat_number'],
            price=data['price'],
            status=TicketStatus(
                data.get('status', 'booked')
            )
        )

    except Exception as e:
        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_ticket)

    error = commit_data()

    if error:
        return error

    return jsonify(ticket_schema.dump(new_ticket)), 201

# Invoke-RestMethod -Uri http://127.0.0.1:5000/tickets -Method POST -ContentType "application/json" -Body '{"trip_id":1, "passenger_id":2, "seat_number":1, "price":100}'

@app.route('/tickets/<int:id>', methods=['PUT'])
def update_ticket(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({"message": "Ticket not found"}), 404

    data = request.json

    if 'trip_id' in data:

        trip = db.session.get(Trip, data['trip_id'])

        if not trip:
            return jsonify({"message": "Trip not found"}), 404

        ticket.trip_id = data['trip_id']

    if 'passenger_id' in data:

        passenger = db.session.get(
            Passenger,
            data['passenger_id']
        )

        if not passenger:
            return jsonify({"message": "Passenger not found"}), 404

        ticket.passenger_id = data['passenger_id']

    ticket.seat_number = data.get(
        'seat_number',
        ticket.seat_number
    )

    ticket.price = data.get(
        'price',
        ticket.price
    )

    if 'status' in data:
        ticket.status = TicketStatus(data['status'])

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Ticket updated successfully"
    })

# Invoke-RestMethod -Uri http://127.0.0.1:5000/tickets/1 -Method PUT -ContentType "application/json" -Body '{"seat_number":2, "price":150}'

@app.route('/tickets/<int:id>', methods=['DELETE'])
def delete_ticket(id):

    ticket = db.session.get(Ticket, id)

    if not ticket:
        return jsonify({"message": "Ticket not found"}), 404

    db.session.delete(ticket)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Ticket deleted successfully"
    })

# ──────────────────────────────────────────────
# PAYMENTS
# ──────────────────────────────────────────────
@app.route('/payments', methods=['GET'])
def get_payments():

    payments = Payment.query.all()

    return jsonify(payments_schema.dump(payments))
# curl.exe -v http://127.0.0.1:5000/payments

@app.route('/payments/<int:id>', methods=['GET'])
def get_payment(id):

    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({"message": "Payment not found"}), 404

    return jsonify(payment_schema.dump(payment))
# curl.exe -v http://127.0.0.1:5000/payments/1

@app.route('/payments', methods=['POST'])
def create_payment():

    data = request.json

    ticket = db.session.get(Ticket, data['ticket_id'])

    if not ticket:
        return jsonify({"message": "Ticket not found"}), 404

    existing_payment = Payment.query.filter_by(
        ticket_id=ticket.ticket_id
    ).first()

    if existing_payment:
        return jsonify({
            "message": "Ticket already has payment"
        }), 400

    try:

        new_payment = Payment(
            ticket_id=data['ticket_id'],
            amount=data['amount'],
            payment_method=PaymentMethod(
                data['payment_method']
            ),
            status=PaymentStatus(
                data.get('status', 'completed')
            )
        )

    except Exception as e:
        return jsonify({
            "message": "Invalid input",
            "error": str(e)
        }), 400

    db.session.add(new_payment)

    error = commit_data()

    if error:
        return error

    return jsonify(payment_schema.dump(new_payment)), 201
# Invoke-RestMethod -Uri http://127.0.0.1:5000/payments -Method POST -ContentType "application/json" -Body '{"ticket_id":1, "amount":100, "payment_method":"credit_card"}'

@app.route('/payments/<int:id>', methods=['PUT'])
def update_payment(id):
    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({"message": "Payment not found"}), 404

    data = request.json

    if 'ticket_id' in data:

        ticket = db.session.get(Ticket, data['ticket_id'])

        if not ticket:
            return jsonify({"message": "Ticket not found"}), 404

        existing_payment = Payment.query.filter_by(
            ticket_id=ticket.ticket_id
        ).first()

        if existing_payment and existing_payment.payment_id != payment.payment_id:
            return jsonify({
                "message": "Ticket already has payment"
            }), 400

        payment.ticket_id = data['ticket_id']

    payment.amount = data.get(
        'amount',
        payment.amount
    )

    if 'payment_method' in data:
        payment.payment_method = PaymentMethod(data['payment_method'])

    if 'status' in data:
        payment.status = PaymentStatus(data['status'])

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Payment updated successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/payments/1 -Method PUT -ContentType "application/json" -Body '{"amount":150}'

@app.route('/payments/<int:id>', methods=['DELETE'])
def delete_payment(id):
    payment = db.session.get(Payment, id)

    if not payment:
        return jsonify({"message": "Payment not found"}), 404

    db.session.delete(payment)

    error = commit_data()

    if error:
        return error

    return jsonify({
        "message": "Payment deleted successfully"
    })
# Invoke-RestMethod -Uri http://127.0.0.1:5000/payments/1 -Method DELETE

if __name__ == '__main__':
    app.run(debug=True)