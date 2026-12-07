
# News Studio

A simple web application for Arabic news articles using FastAPI, SQLModel, SQLite, React, TypeScript and Vite.

I collected 15 Arabic articles and saved them in a JSON file.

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

- GET /articles - Get all articles
- GET /articles/{id} - Get one article
- POST /articles - Add an article
- PUT /articles/{id} - Update an article
- DELETE /articles/{id} - Delete an article
- GET /articles?source=... - Filter by source

If an article does not exist, the API returns 404.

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

## Frontend Routes

- / - Home page
- /articles/:id - Article details

## CORS

I configured CORS in FastAPI to allow the frontend to communicate with the backend.

## Testing

I tested the API endpoints using Swagger UI.

http://127.0.0.1:8000/docs

I also tested article loading, article details, error handling, adding articles and navigation between articles.

To build the frontend, run the following command inside the frontend folder:

```powershell
npm run build
```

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