from flask import Blueprint, jsonify, request

from extensions import db
from models.route import Route
from models.terminal import Terminal
from schemas.route_schema import RouteSchema

route_bp = Blueprint('route_bp', __name__)

route_schema = RouteSchema()
routes_schema = RouteSchema(many=True)


@route_bp.route('/routes', methods=['GET'])
def get_routes():

    routes = Route.query.all()

    return jsonify(
        routes_schema.dump(routes)
    )


@route_bp.route('/routes/<int:id>', methods=['GET'])
def get_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({
            "message": "Route not found"
        }), 404

    return jsonify(
        route_schema.dump(route)
    )


@route_bp.route('/routes', methods=['POST'])
def create_route():

    data = request.json

    origin = db.session.get(
        Terminal,
        data['origin_terminal_id']
    )

    destination = db.session.get(
        Terminal,
        data['destination_terminal_id']
    )

    if not origin:
        return jsonify({
            "message": "Origin terminal not found"
        }), 404

    if not destination:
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

        db.session.add(new_route)
        db.session.commit()

        return jsonify(
            route_schema.dump(new_route)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating route",
            "error": str(e)
        }), 400


@route_bp.route('/routes/<int:id>', methods=['PUT'])
def update_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({
            "message": "Route not found"
        }), 404

    data = request.json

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

    db.session.commit()

    return jsonify({
        "message": "Route updated successfully"
    })


@route_bp.route('/routes/<int:id>', methods=['DELETE'])
def delete_route(id):

    route = db.session.get(Route, id)

    if not route:
        return jsonify({
            "message": "Route not found"
        }), 404

    db.session.delete(route)
    db.session.commit()

    return jsonify({
        "message": "Route deleted successfully"
    })