from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
import sqlite3

# ---------------- CONFIG ----------------

SECRET_KEY = "supersecretkey123"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

DB_NAME = "cognitive.db"

# ---------------- APP ----------------

app = FastAPI()

# ---------------- CORS ----------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- SECURITY ----------------

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# ---------------- DATABASE ----------------

def get_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT
    )
    """)

    conn.commit()
    conn.close()


init_db()

# ---------------- MODELS ----------------

class UserRegister(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


# ---------------- PASSWORD ----------------

def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(password: str, hashed: str):
    return pwd_context.verify(password, hashed)


# ---------------- JWT ----------------

def create_token(data: dict):

    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    payload = data.copy()
    payload.update({"exp": expire})

    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def get_current_user(token: str = Depends(oauth2_scheme)):

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

        email = payload.get("sub")

        if email is None:
            raise HTTPException(status_code=401)

        return email

    except JWTError:
        raise HTTPException(status_code=401)


# ---------------- ROUTES ----------------

@app.get("/")
def home():
    return {"status": "Backend Running 🚀"}


# REGISTER
@app.post("/register")
def register(user: UserRegister):

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE email=?", (user.email,))
    existing = cursor.fetchone()

    if existing:
        raise HTTPException(400, "User already exists")

    hashed = hash_password(user.password)

    cursor.execute(
        "INSERT INTO users (email, password) VALUES (?, ?)",
        (user.email, hashed)
    )

    conn.commit()
    conn.close()

    return {"message": "Registered successfully"}


# LOGIN
@app.post("/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends()):

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE email=?", (form.username,))
    user = cursor.fetchone()

    conn.close()

    if not user:
        raise HTTPException(401, "Invalid credentials")

    if not verify_password(form.password, user["password"]):
        raise HTTPException(401, "Invalid credentials")

    token = create_token({"sub": user["email"]})

    return {
        "access_token": token,
        "token_type": "bearer"
    }


# PROFILE
@app.get("/profile")
def profile(current_user: str = Depends(get_current_user)):

    return {
        "email": current_user,
        "status": "Authenticated"
    }


# FAKE AI DATA (Demo)

@app.get("/score")
def score(user=Depends(get_current_user)):
    return {"score": 87}


@app.get("/risk")
def risk(user=Depends(get_current_user)):
    return {"risk": "Low"}


@app.get("/activity")
def activity(user=Depends(get_current_user)):

    return [
        {"id": 1, "text": "Login detected"},
        {"id": 2, "text": "Profile accessed"},
        {"id": 3, "text": "Cognitive test completed"},
    ]
