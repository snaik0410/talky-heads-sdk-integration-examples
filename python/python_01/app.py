import os
import requests
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

BACKEND_URL = os.environ.get("BACKEND_URL", "https://your-backend.example.com")
API_KEY = os.environ.get("TALKING_HEAD_API_KEY", "")

@app.route("/api/tts", methods=["POST"])
def tts_proxy():
    headers = {"Content-Type": "application/json"}
    if API_KEY:
        headers["X-API-Key"] = API_KEY

    resp = requests.post(
        f"{BACKEND_URL}/api/tts",
        headers=headers,
        data=request.get_data(),
    )
    return resp.content, resp.status_code, {"Content-Type": resp.headers.get("Content-Type", "application/json")}

@app.route("/api/asset-token", methods=["POST"])
def asset_token_proxy():
    resp = requests.post(f"{BACKEND_URL}/api/asset-token", json={"client_id": os.environ.get("ASSET_TOKEN_CLIENT_ID", "")})
    return jsonify(resp.json()), resp.status_code

@app.route("/")
def index():
    return render_template("index.html", encryption_key=os.environ.get("AVATAR_ENCRYPTION_KEY", ""))

if __name__ == "__main__":
    app.run(debug=True, port=5001)
