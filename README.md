# News Studio

A simple web application for Arabic news articles using FastAPI, SQLModel, SQLite, React, TypeScript and Vite.

I collected 15 Arabic articles and saved them in a JSON file.

The project also includes machine learning for article classification and AI-powered editorial tools using Google Gemini API.

## How to run

### Backend

Go to the backend folder:

```powershell
cd backend
```

Create and activate the virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the requirements:

```powershell
pip install -r requirements.txt
```

### Gemini API Configuration

Create a `.env` file inside the backend folder and add the following:

```env
LLM_API_KEY=your_api_key_here
LLM_MODEL=gemini-3.5-flash-lite
LLM_TIMEOUT=60
```

You can create an API key using Google AI Studio:

https://aistudio.google.com/api-keys

The `.env` file is included in `.gitignore` to prevent uploading the API key to GitHub.

Never share your real API key or commit it to GitHub.

### Database

Add the articles to the database:

```powershell
python seed.py
```

Run the server:

```powershell
fastapi dev main.py
```

Backend URL:

http://127.0.0.1:8000

### Frontend

Open a new terminal from the main project folder:

```powershell
cd frontend
```

Install the dependencies:

```powershell
npm install
```

Run the frontend:

```powershell
npm run dev
```

Open the application:

http://localhost:5173

Both the backend and frontend must be running.

## Endpoints

### Articles

- GET /articles - Get all articles
- GET /articles/{id} - Get one article
- POST /articles - Add an article
- PUT /articles/{id} - Update an article
- DELETE /articles/{id} - Delete an article
- GET /articles?source=... - Filter by source

If an article does not exist, the API returns 404.

### AI Endpoints

- POST /ai/summary - Generate a two-sentence summary.
- POST /ai/headlines - Generate three alternative headlines.
- POST /ai/social - Generate posts for Facebook, X, and Instagram.

All AI endpoints receive an article in JSON format.

Example request:

```json
{
  "article": "Article text here"
}
```

The AI endpoints return structured JSON responses.

Pydantic is used to validate the request and response data.

Invalid request data returns HTTP 422.

AI service errors return HTTP 502.

## Frontend Features

- Display articles from the API.
- Display the title and source of each article.
- Read the full article by clicking on its title.
- Use TypeScript types for articles.
- Show loading and error messages.
- Support Arabic content and RTL layout.
- Add new articles using a form.
- Use React Router for individual article URLs.
- Support different screen sizes.

### AI Features

- Generate AI-powered article summaries.
- Generate three alternative headlines.
- Generate social media posts for Facebook, X, and Instagram.
- Display AI results in separate sections.
- Show loading states and handle AI errors.
- Copy individual or complete AI results.
- Display toast notifications when copying content.
- Process temporary articles without saving them to the database.
- Keep AI results when switching between articles during the current session.
- Display a reading progress bar.
- Display social media icons and styled result cards.

## Frontend Routes

- / - Home page
- /articles/:id - Article details

## CORS

I configured CORS in FastAPI to allow the frontend to communicate with the backend.

## Testing

I tested the API endpoints using Swagger UI.

http://127.0.0.1:8000/docs

I also tested article loading, article details, error handling, adding articles and navigation between articles.

### AI Testing

- Tested all three AI endpoints using Swagger UI.
- Tested structured JSON responses.
- Tested Pydantic request validation.
- Tested invalid AI model configuration and error handling.
- Tested AI buttons in the frontend.
- Tested loading states and error messages.
- Tested temporary article processing.
- Tested copying AI-generated content.
- Tested keeping AI results when switching between articles.
- Tested the reading progress bar.

To build the frontend, run the following command inside the frontend folder:

```powershell
npm run build
```

The frontend production build completed successfully.

## Machine Learning - Day 3

The ML module classifies Arabic news articles into three categories:
Politics, Sports, and Technology.

### How to Run

```powershell
cd ml
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
jupyter notebook
```

Open `classifier.ipynb` and run all cells.

### Dataset

- 30 Arabic news articles.
- 10 articles per category.
- 80% training data and 20% testing data.
- 6265 TF-IDF features.

### Model Results

| Model | Accuracy |
|---|---|
| Multinomial Naive Bayes | 100% |
| Logistic Regression | 100% |

Both models correctly classified all 6 testing articles.

The notebook also includes a new sentence prediction,
model comparison, and confusion matrices.

### Limitations

The dataset is small, so the results do not guarantee
the same accuracy on larger or unseen datasets.

## AI Integration - Day 4

I integrated Google Gemini API into the News Studio project to add AI-powered editorial tools.

### AI Provider

I chose Google Gemini because it provides a free tier and allows developers to integrate AI models into their applications using an API.

### Prompt Engineering

Each AI feature has its own prompt file.

- `summary.txt` - Instructions for generating a two-sentence summary.
- `headlines.txt` - Instructions for generating three alternative headlines.
- `social.txt` - Instructions for generating social media posts.

The prompts are stored in a separate `prompts/` folder instead of being written directly inside the API endpoints.

### Structured Outputs

I used structured JSON outputs instead of free text to make AI responses easier to process and display in the frontend.

Pydantic models are used to validate the structure of the AI responses.

### Security

- The API key is stored in a `.env` file.
- The `.env` file is excluded from Git using `.gitignore`.
- AI requests are handled by the backend.
- The API key is not exposed to the frontend.

### Limitations

- The Gemini free tier has request and token limits.
- AI requests may fail or take longer because of API availability or timeouts.
- AI-generated content may contain inaccurate information and should be reviewed before publication.
- Structured outputs validate the response format but do not guarantee factual accuracy.
- AI results are stored in the frontend state and are not permanently saved in the database.

## Daily Learning Notes

- [Day 1 - Backend and API](notes/day1.md)
- [Day 2 - React and TypeScript](notes/day2.md)
- [Day 3 - Artificial Intelligence and Machine Learning](notes/day3.md)
- [Day 4 - Prompt Engineering and API Integration](notes/day4.md)