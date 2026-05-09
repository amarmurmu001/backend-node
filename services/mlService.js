const axios = require('axios');

class MLService {
  async predictToxicity(text) {
    try {
      const mlUrl = process.env.PYTHON_ML_URL || 'http://localhost:8000/v1/predict';
      const response = await axios.post(mlUrl, { text });
      return response.data;
    } catch (error) {
      console.error("ML Service Error:", error.message);
      // Fallback response if ML service is down
      return {
        label: "Safe",
        confidence: 0,
        toxic_keywords: [],
        polite_suggestion: "Unable to reach ML server. " + text
      };
    }
  }
}

module.exports = new MLService();
