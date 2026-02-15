import pandas as pd
from sklearn.cluster import DBSCAN
import joblib

# Load dataset
df = pd.read_csv("incidents_with_pollachi.csv")

coords = df[["latitude", "longitude"]].values

# Train ML model
model = DBSCAN(eps=0.002, min_samples=3)
clusters = model.fit_predict(coords)

df["cluster"] = clusters

def risk_label(c):
    if c == -1:
        return "LOW"
    else:
        return "HIGH"

df["risk"] = df["cluster"].apply(risk_label)

# Save outputs
joblib.dump(model, "crime_model.pkl")
df.to_csv("ml_output.csv", index=False)

print("ML Model Trained Successfully")