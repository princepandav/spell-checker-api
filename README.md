1. Prerequisites
Node.js: Ensure Node.js (v18+ recommended) is installed on your machine.

2. Installation
Open your terminal inside the spell-checker-api folder and install the required dependencies:

Bash
npm install express cors dotenv

3. Setup the Dictionary Data
Ensure you have a data folder in the root directory containing your dictionary.csv file.

The CSV must have a header row with a column named word.

Example data/dictionary.csv format:

Code snippet
word
apple
awesome
algorithm
4. Setup Environment Variables
Create a .env file in the root of your project and add the following configuration:

Code snippet
PORT=3000
NODE_ENV=development
5. Start the Server
Run the following command to boot up the API:

Bash
node src/server.js
Note: Wait for the terminal to confirm that the dictionary and Bloom Filter are fully loaded into memory before sending requests.

📡 API Endpoints
1. Health Check
Verify that the server is running and the memory structures are actively loaded.

Endpoint: GET /api/v1/health

Response:

JSON
{
  "status": "active",
  "message": "Spell Checker Engine is running."
}
2. Spell Check
Analyze a block of text, identify typos, and get the top closest valid dictionary words.

Endpoint: POST /api/v1/check

Headers: Content-Type: application/json

Request Body:

JSON
{
  "text": "I am writing teh code for my awesom project."
}
Success Response:

JSON
{
  "status": "success",
  "originalText": "I am writing teh code for my awesom project.",
  "misspellings": [
    {
      "word": "teh",
      "suggestions": ["the", "ten", "tea"]
    },
    {
      "word": "awesom",
      "suggestions": ["awesome"]
    }
  ],
  "metrics": {
    "wordsChecked": 9,
    "errorsFound": 2,
    "processingTimeMs": 14.52
  }
}
🧪 Testing the API
Method 1: Using Thunder Client (VS Code) or Postman
Open the extension/app and create a New Request.

Set the method to POST.

Enter the URL: http://localhost:3000/api/v1/check

Go to the Body tab, select Raw -> JSON, paste the request body above, and hit Send.

Method 2: Using cURL (Terminal)
Bash
curl -X POST http://localhost:3000/api/v1/check \\
-H "Content-Type: application/json" \\
-d '{"text": "I am writing teh code for my awesom project."}'
"""

with open('/mnt/data/README-v2.md', 'w', encoding='utf-8') as f:
f.write(readme_content)

print("File generated successfully.")


## 📁 Folder Structure

```text
spell-checker-api/
├── src/
│   ├── config/
│   │   └── dictionaryLoader.js     # Streams CSV into memory on startup
│   ├── controllers/
│   │   └── spellCheckController.js # API request/response logic
│   ├── routes/
│   │   └── apiRoutes.js            # Express router for endpoints
│   ├── services/
│   │   ├── bloomFilter.js          # O(1) probabilistic lookup logic
│   │   └── levenshtein.js          # DP distance algorithm (Suggestions)
│   ├── app.js                      # Express setup, middleware, and CORS
│   └── server.js                   # Entry point, bootstrap, and shutdown logic
├── data/
│   └── dictionary.csv              # Raw dictionary dataset (100k+ words)
├── .env                            # Environment variables (e.g., PORT)
├── .gitignore                      # Ignored files (node_modules, .env)
├── package.json                    # Project dependencies and scripts
└── README.md                       # Project documentation

🚀 How to Use the Project
1. Prerequisites
Node.js: Ensure Node.js (v18+ recommended) is installed on your machine.

2. Installation
Open your terminal inside the spell-checker-api folder and install the required dependencies:

Bash
npm install express cors dotenv

3. Setup the Dictionary Data
Ensure you have a data folder in the root directory containing your dictionary.csv file.

The CSV must have a header row with a column named word.

Example data/dictionary.csv format:

Code snippet
word
apple
awesome
algorithm
4. Setup Environment Variables
Create a .env file in the root of your project and add the following configuration:

Code snippet
PORT=3000
NODE_ENV=development
5. Start the Server
Run the following command to boot up the API:

Bash
node src/server.js
Note: Wait for the terminal to confirm that the dictionary and Bloom Filter are fully loaded into memory before sending requests.

📡 API Endpoints
1. Health Check
Verify that the server is running and the memory structures are actively loaded.

Endpoint: GET /api/v1/health

Response:

JSON
{
  "status": "active",
  "message": "Spell Checker Engine is running."
}
2. Spell Check
Analyze a block of text, identify typos, and get the top closest valid dictionary words.

Endpoint: POST /api/v1/check

Headers: Content-Type: application/json

Request Body:

JSON
{
  "text": "I am writing teh code for my awesom project."
}
Success Response:

JSON
{
  "status": "success",
  "originalText": "I am writing teh code for my awesom project.",
  "misspellings": [
    {
      "word": "teh",
      "suggestions": ["the", "ten", "tea"]
    },
    {
      "word": "awesom",
      "suggestions": ["awesome"]
    }
  ],
  "metrics": {
    "wordsChecked": 9,
    "errorsFound": 2,
    "processingTimeMs": 14.52
  }
}
🧪 Testing the API
Method 1: Using Thunder Client (VS Code) or Postman
Open the extension/app and create a New Request.

Set the method to POST.

Enter the URL: http://localhost:3000/api/v1/check

Go to the Body tab, select Raw -> JSON, paste the request body above, and hit Send.

Method 2: Using cURL (Terminal)
Bash
curl -X POST http://localhost:3000/api/v1/check \
-H "Content-Type: application/json" \
-d '{"text": "I am writing teh code for my awesom project."}'
