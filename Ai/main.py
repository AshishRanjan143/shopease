from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Tuple
import pandas as pd
import math
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()




# Allow requests from your frontend
origins = [
    "http://localhost:3000",  # Your Next.js frontend
    "http://127.0.0.1:3000",  # Sometimes localhost resolves to 127.0.0.1
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,            # Origins that are allowed
    allow_credentials=True,
    allow_methods=["*"],              # Allow all HTTP methods (POST, GET, etc.)
    allow_headers=["*"],              # Allow all headers
)


# Load shop data
try:
    df = pd.read_csv("mall_shops.csv")
except Exception as e:
    raise RuntimeError(f"Failed to load mall_shops.csv: {e}")

# Euclidean distance function
def distance(a: Tuple[float, float], b: Tuple[float, float]) -> float:
    return math.sqrt((a[0] - b[0])**2 + (a[1] - b[1])**2)

# Input schema
class ItemList(BaseModel):
    items: List[str]

@app.post("/match-and-route")
def match_and_route(payload: ItemList):
    item_list = payload.items
    matched_shops: Dict[str, Tuple[float, float]] = {}

    for item in item_list:
        min_dist = float("inf")
        best_shop = None
        for _, row in df.iterrows():
            if item.lower() in row["Products"].lower().split(","):
                dist = distance((0, 0), (row["X"], row["Y"]))
                if dist < min_dist:
                    min_dist = dist
                    best_shop = row
        if best_shop is not None:
            matched_shops[best_shop["Shop Name"]] = (best_shop["Floor"], best_shop["Shop No"])

    if not matched_shops:
        raise HTTPException(status_code=404, detail="No matching shops found")

    # Greedy route
    current = (0, 0)
    route = []
    locations = matched_shops.copy()

    while locations:
        nearest = min(locations.items(), key=lambda s: distance(current, s[1]))
        route.append(nearest[0])
        current = nearest[1]
        del locations[nearest[0]]

    return {
        "matchedShops": matched_shops,
        "route": route
    }
