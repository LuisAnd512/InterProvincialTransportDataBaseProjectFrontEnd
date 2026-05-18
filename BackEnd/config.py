import os

class Config:
    SQLALCHEMY_DATABASE_URI = (
        'mysql+pymysql://root:root@localhost:3306/finalproject'
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False