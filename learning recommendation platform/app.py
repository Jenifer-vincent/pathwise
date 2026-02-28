from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Load trained model
vectorizer, tfidf_matrix, df = joblib.load("recommendation_model.pkl")

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    goal = data.get("goal", "").lower()

    # Convert user goal into vector
    user_vec = vectorizer.transform([goal])

    # Compute similarity
    similarity_scores = cosine_similarity(user_vec, tfidf_matrix).flatten()
    
    # Check similarity threshold (0.2)
    max_score = similarity_scores.max()
    if max_score < 0.2:
        return jsonify({"recommendations": []})

    # Get indices sorted by similarity
    sorted_indices = similarity_scores.argsort()[::-1]
    results = df.iloc[sorted_indices].copy()
    results["similarity"] = similarity_scores[sorted_indices]

    # Sort by similarity first, then rating
    results = results.sort_values(by=["similarity", "rating"], ascending=[False, False])

    # Return top 5 recommendations
    recommendations = []
    for _, row in results.head(5).iterrows():
        # Simple parsing for skills if it's a string like '{"A", "B"}'
        skills_str = str(row["skills"])
        tags = [s.strip().replace('"', '') for s in skills_str.strip("{}").split(",")]
        
        recommendations.append({
            "id": str(row.name), # Using the index as id
            "title": row["course"],
            "platform": row["partner"] if row["partner"] in ["Coursera", "Udemy", "edX", "fast.ai", "MIT OCW"] else "Coursera",
            "level": row["level"].strip() if isinstance(row["level"], str) else "Beginner",
            "duration": row["duration"],
            "tags": tags[:5], # Send top 5 tags
            "description": f"Learn {row['course']} from {row['partner']}. Skills: {', '.join(tags[:3])}",
            "matchScore": int(row["similarity"] * 100)
        })

    return jsonify({"recommendations": recommendations})

if __name__ == "__main__":
    app.run(debug=True)
