from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, database

from fastapi.middleware.cors import CORSMiddleware



app = FastAPI()

# Define a list of allowed origins (your frontend URL)
origins = [
    "http://localhost:3000",
    "http://192.168.0.2:3000", # If your frontend is running on a different machine
    "http://192.168.0.5:3000",
    "http://0.0.0.0:3000",
    "http://192.168.0.152:3000"
]

# Add CORS middleware to the application
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, etc)
    allow_headers=["*"], # Allow all headers
)

# Создание таблиц при первом запуске
models.Base.metadata.create_all(bind=database.engine)

# Зависимость для получения сессии БД
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Эндпоинт для создания заметки
@app.post("/notes/", response_model=schemas.Note)
def create_note(note: schemas.NoteCreate, db: Session = Depends(get_db)):
    db_note = models.Note(**note.dict())
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note

# Эндпоинт для получения всех заметок
@app.get("/notes/", response_model=list[schemas.Note])
def read_notes(db: Session = Depends(get_db)):
    notes = db.query(models.Note).all()
    return notes

@app.get("/notes/{note_id}", response_model=schemas.Note)
def read_note(note_id: int, db: Session = Depends(get_db)):
    db_note = db.query(models.Note).filter(models.Note.id == note_id).first()
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return db_note