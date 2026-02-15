from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import math
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Load dataset
df = pd.read_csv("incidents_with_pollachi.csv")
df["timestamp"] = pd.to_datetime(df["timestamp"])

# Distance calculator (km)
def haversine(lat1, lon1, lat2, lon2):
    R = 6371
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2) ** 2 +
        math.cos(math.radians(lat1)) *
        math.cos(math.radians(lat2)) *
        math.sin(dlon / 2) ** 2
    )
    return 2 * R * math.asin(math.sqrt(a))

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    lat = data["latitude"]
    lon = data["longitude"]

    recent = df[df["timestamp"] >= datetime.now() - timedelta(days=30)]

    nearby = recent[
        recent.apply(
            lambda r: haversine(lat, lon, r["latitude"], r["longitude"]) <= 1,
            axis=1
        )
    ]

    stats = nearby["incident_type"].value_counts().to_dict()
    total = sum(stats.values())

    if total >= 5:
        risk = "HIGH RISK"
    elif total >= 2:
        risk = "CAUTION"
    else:
        risk = "SAFE"

    reasons = [
        {"type": k.capitalize(), "count": v}
        for k, v in stats.items()
    ]

    return jsonify({
        "risk": risk,
        "reasons": reasons
    })

if __name__ == "__main__":
    app.run(debug=True)