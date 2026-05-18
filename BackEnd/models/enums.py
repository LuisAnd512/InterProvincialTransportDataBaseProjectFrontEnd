import enum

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