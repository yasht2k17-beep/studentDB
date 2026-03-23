from fastapi import FastAPI,Depends,UploadFile,File,Form,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from sqlalchemy.orm import Session
from database import engine,SessionLocal,Base
import models
from schemas import StudentResponse
from typing import List

models.Base.metadata.create_all(bind=engine)
app=FastAPI()

app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_credentials=True,allow_methods=["*"],allow_headers=["*"])

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/students/",response_model=StudentResponse)
async def create_student(name: str=Form(...),age:int=Form(...),roll_no:str=Form(...),email:str=Form(...),phone_no:str=Form(...),photo:UploadFile=File(...),db:Session=Depends(get_db)):
    image_size=await photo.read()

    student=models.Student(name=name,age=age,roll_no=roll_no,email=email,phone_no=phone_no,photo=image_size)

    db.add(student)
    db.commit()
    db.refresh(student)

    return student

@app.get("/students/",response_model=list[StudentResponse])
def get_students(db:Session=Depends(get_db)):
    students=db.query(models.Student).all()
    return students

@app.get("/students/{student_id}",response_model=StudentResponse)
def get_student(student_id:int,db:Session=Depends(get_db)):
    student=db.query(models.Student).filter(models.Student.id==student_id).first()

    if not student:
        raise HTTPException(status_code=404,detail="Student not Found")
    
    return student

@app.get("/students/{student_id}/photo")
def get_photo(student_id:int,db:Session=Depends(get_db)):
    student=db.query(models.Student).filter(models.Student.id==student_id).first()

    if not student:
        raise HTTPException(status_code=404,detail="Student not Found")
    
    return Response(content=student.photo,media_type="image/jpeg")

@app.delete("/students/{student_id}")
def delete_student(student_id:int,db:Session=Depends(get_db)):
    student=db.query(models.Student).filter(models.Student.id==student_id).first()

    if not student:
        raise HTTPException(status_code=404,detail="Student not Found")
    
    db.delete(student)
    db.commit()
    return {"message":"Student deleted"}