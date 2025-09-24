from flask import Flask, jsonify
import os

app = Flask(__name__)

@app.route("/api/hello")
def hello():
    who = os.getenv("WHO", "backend")
    return jsonify(message=f"Hello from {who}")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)))
