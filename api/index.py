from fastapi import FastAPI

app = FastAPI()

@app.get("/api/python")
def hello_python():
    return {"status": "success", "message": "Hello from Python backend!"}