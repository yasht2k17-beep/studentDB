from pydantic import BaseModel

class StudentBase(BaseModel):
    name:str
    age:int
    email:str
    phone_no:str

class StudentResponse(StudentBase):
    id:int

    class Config:
        from_attributes=True