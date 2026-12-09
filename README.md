# news-studio


A simple API for Arabic news articles using FastAPI, SQLModel and SQLite.

I collected 15 Arabic articles and saved them in a JSON file.

## How to run

Go to the backend folder:

```
cd backend
```

Create and activate the virtual environment:

```
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the requirements:

```
pip install -r requirements.txt
```

Add the articles to the database:

```
python seed.py
```

Run the server:

```
fastapi dev main.py
```

## Endpoints

- GET /articles - Get all articles
- GET /articles/{id} - Get one article
- POST /articles - Add an article
- PUT /articles/{id} - Update an article
- DELETE /articles/{id} - Delete an article
- GET /articles?source=... - Filter by source

If an article does not exist, the API returns 404.

## Testing

I tested the endpoints using Swagger UI.

http://127.0.0.1:8000/docs

