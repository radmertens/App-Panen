from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# biar React bisa connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# struktur data dari frontend
class ProfitInput(BaseModel):
    komoditas: str
    jumlah_panen: float
    harga_jual: float

@app.get("/")
def home():
    return {"message": "Backend jalan"}

# endpoint hitung
@app.post("/hitung-keuntungan")
def hitung_keuntungan(data: ProfitInput):
    keuntungan = data.jumlah_panen * data.harga_jual

    return {
        "komoditas": data.komoditas,
        "keuntungan": keuntungan
    }