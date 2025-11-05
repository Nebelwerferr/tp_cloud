import os
from flask import Flask, jsonify
from flask_cors import CORS 

app = Flask(__name__)
CORS(app) 

@app.route('/hello')
def hello_world():
    return jsonify(message="Bonjour de la part de Cloud Run!")
    
if __name__ == "__main__":
    port = int(os.environ.get('PORT', 8080))
    app.run(debug=True, host='0.0.0.0', port=port)