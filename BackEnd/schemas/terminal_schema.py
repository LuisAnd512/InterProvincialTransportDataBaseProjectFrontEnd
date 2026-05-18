from extensions import ma
from models.terminal import Terminal

class TerminalSchema(ma.SQLAlchemyAutoSchema):

    class Meta:
        model = Terminal
        load_instance = True