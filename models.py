from sqlalchemy import Column,Integer,String,LargeBinary
from database import Base

class Student(Base):
    __tablename__="students"

    id=Column(Integer,primary_key=True,index=True)
    name=Column(String(100))
    age=Column(Integer)
    roll_no=Column(String(5),unique=True)
    email=Column(String(100),unique=True)
    phone_no=Column(String(10),unique=True)
    photo=Column(LargeBinary)