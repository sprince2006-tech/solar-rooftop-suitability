"""Flask machine learning service.

Day 3: only the health check exists.
Prediction routes are added on Days 18 to 20, once the model is trained.
"""

from datetime import datetime, timezone

from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException

# Only the React app on this address may call this service from a browser.
FRONTEND_ORIGIN = "http://localhost:5173"
PORT = 5001

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": FRONTEND_ORIGIN}})


@app.get("/health")
def health():
    # The frontend and the backend use this to check that the service is running.
    return jsonify(
        status="ok",
        message="Flask ML service is running",
        time=datetime.now(timezone.utc).isoformat(),
    )


@app.errorhandler(HTTPException)
def handle_http_error(error):
    # Wrong addresses and wrong methods get a JSON message, not an HTML page.
    return jsonify(error=error.description), error.code


@app.errorhandler(Exception)
def handle_unexpected_error(error):
    # Log the full traceback for debugging, but send only a safe message to the caller.
    app.logger.exception("Unexpected error: %s", error)
    return jsonify(error="Internal server error"), 500


if __name__ == "__main__":
    # Listen only on this computer (127.0.0.1) for safety during development.
    app.run(host="127.0.0.1", port=PORT, debug=True)