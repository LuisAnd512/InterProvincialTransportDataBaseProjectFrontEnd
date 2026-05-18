from flask import Blueprint, jsonify, request

from extensions import db
from models.terminal import Terminal
from schemas.terminal_schema import TerminalSchema

terminal_bp = Blueprint('terminal_bp', __name__)

terminal_schema = TerminalSchema()
terminals_schema = TerminalSchema(many=True)


@terminal_bp.route('/terminals', methods=['GET'])
def get_terminals():

    terminals = Terminal.query.all()

    return jsonify(
        terminals_schema.dump(terminals)
    )


@terminal_bp.route('/terminals/<int:id>', methods=['GET'])
def get_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({
            "message": "Terminal not found"
        }), 404

    return jsonify(
        terminal_schema.dump(terminal)
    )


@terminal_bp.route('/terminals', methods=['POST'])
def create_terminal():

    data = request.json

    try:

        new_terminal = Terminal(
            name=data['name'],
            city=data['city'],
            province=data['province'],
            address=data.get('address')
        )

        db.session.add(new_terminal)
        db.session.commit()

        return jsonify(
            terminal_schema.dump(new_terminal)
        ), 201

    except Exception as e:

        db.session.rollback()

        return jsonify({
            "message": "Error creating terminal",
            "error": str(e)
        }), 400


@terminal_bp.route('/terminals/<int:id>', methods=['PUT'])
def update_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({
            "message": "Terminal not found"
        }), 404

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

    db.session.commit()

    return jsonify({
        "message": "Terminal updated successfully"
    })


@terminal_bp.route('/terminals/<int:id>', methods=['DELETE'])
def delete_terminal(id):

    terminal = db.session.get(Terminal, id)

    if not terminal:
        return jsonify({
            "message": "Terminal not found"
        }), 404

    db.session.delete(terminal)
    db.session.commit()

    return jsonify({
        "message": "Terminal deleted successfully"
    })