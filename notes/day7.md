
# Day 7 - Polish & Demo

## What I Completed

- Improved the frontend design and editorial dashboard.
- Integrated the trained Machine Learning model into the main application.
- Added automatic article classification into Politics, Sports, and Technology.
- Added Smart Diff to compare the original and edited articles.
- Tested the application using Docker Compose.
- Tested all five AI features.
- Updated the main README and added a screenshot.
- Deployed the application online using Neon, Render, and Vercel.
- Tested the application online and added a screenshot of the live website.

## What I Learned

- How to save and load a trained Machine Learning model using Joblib.
- How to connect a Machine Learning model to FastAPI.
- How to display classification results and probabilities in React.
- How to compare two texts using the diff library.
- How to test and prepare a complete application for final delivery.
- How to deploy a full-stack application online.
- How to connect different cloud services using environment variables.
- How to connect a Python backend to a cloud PostgreSQL database using psycopg.
- How to connect the frontend to the backend using API requests.
- How to configure CORS for local and cloud environments.
- How to use GitHub for automatic deployment.
- How to keep the local and cloud databases separate.

## Challenges

- Some Gemini API requests were slow or failed.
- VS Code could not resolve some Python imports because the project uses different virtual environments.
- I fixed the Python environment issues and successfully tested the AI features again.
- I needed to configure the database connection for both local and cloud environments.
- After deploying the frontend, I faced a CORS issue because the Vercel URL was not included in the allowed origins.
- I fixed the CORS issue by adding FRONTEND_URL to Render.
- The free Render service may take some time to start after a period of inactivity.

## Technical Decisions

- I used Logistic Regression for article classification.
- I saved the trained model instead of training it every time the application starts.
- I implemented text comparison locally without additional AI API requests.
- I kept the original and edited articles separate.
- I decided to deploy the application online using free cloud services after testing it locally with Docker.
- I used environment variables instead of writing API keys and database passwords directly in the code.
- I kept the frontend, backend, and database on separate cloud services.
- I used the same GitHub repository for both frontend and backend deployment.

---

## Online Deployment - Day 7 (Bonus)

After testing the project locally using Docker, I deployed it online using three free cloud services:

- Neon for the PostgreSQL database.
- Render for the FastAPI backend.
- Vercel for the React frontend.

### Cloud Architecture

```mermaid
flowchart LR
    User --> Vercel[Frontend - Vercel]
    Vercel <--> Render[Backend - Render]
    Render <--> Neon[(PostgreSQL - Neon)]
    Render <--> Gemini[Gemini API]
    Render --> ML[ML Classifier]
    GitHub --> Vercel
    GitHub --> Render
```

### 1. Database - Neon

- Created a PostgreSQL database on Neon.
- Copied the connection string from Neon using the Connect button.
- Changed postgresql:// to postgresql+psycopg:// in the connection string.
- Used psycopg because it is a Python driver for connecting to PostgreSQL.
- Added psycopg to requirements.txt.
- Added the connection string to Render as DATABASE_URL.
- Used DATABASE_URL temporarily in PowerShell to connect to the cloud database.
- Ran seed.py to add the initial 15 articles to the cloud database.
- Kept the local PostgreSQL database separate from the cloud database.

### 2. Backend - Render

- Created a Web Service on Render.
- Connected Render to the GitHub repository.
- Selected the main branch.
- Selected Docker as the runtime.
- Left the Root Directory empty.
- Used the project root as the Docker Build Context.
- Selected backend/Dockerfile to build the backend.
- Used the project root because the backend needs files from the backend, ml, and policy folders.
- Added the database connection and Gemini configuration as environment variables.
- Updated the Dockerfile to support both local and cloud environments.
- Added the /health endpoint to check if the backend is running.
- Tested the backend using Swagger UI.

Render builds the Docker image using the Dockerfile and runs the backend inside a Docker container.

The frontend folder is not needed inside the backend container because the frontend is deployed separately on Vercel.

### 3. Frontend - Vercel

- Connected Vercel to the same GitHub repository.
- Selected the main branch.
- Selected frontend as the Root Directory.
- Selected Vite as the framework.
- Added VITE_API_URL with the Render backend URL.
- Created config.ts to manage the backend URL in one place.
- Used import.meta.env.VITE_API_URL to read the environment variable.
- Used the local backend URL as the default value when VITE_API_URL is not defined.
- Added vercel.json to support React Router.
- Deployed and tested the frontend online.

The environment variable used in Vercel:

```env
VITE_API_URL=https://news-studio-backend.onrender.com
```

This variable tells the frontend where the cloud backend is running.

### 4. Connecting Frontend and Backend

After deploying the frontend on Vercel, I received the live website URL.

At first, the frontend could not access the backend responses because of the CORS configuration.

I returned to Render and added a new environment variable:

```env
FRONTEND_URL=https://news-studio-drab.vercel.app
```

The backend reads FRONTEND_URL and adds it to the allowed origins in the FastAPI CORS configuration.

After updating the environment variables and redeploying the backend, the frontend and backend worked together successfully.

### 5. Environment Variables

| Variable | Platform | Purpose |
|---|---|---|
| DATABASE_URL | Render | Connect the backend to Neon |
| LLM_API_KEY | Render | Connect the backend to Gemini |
| LLM_MODEL | Render | Select the AI model |
| LLM_TIMEOUT | Render | Set the AI request timeout |
| FRONTEND_URL | Render | Allow the frontend origin in CORS |
| VITE_API_URL | Vercel | Define the backend URL |
| PORT | Render (Automatic) | Set the backend port |

I did not add the database connection string or the Gemini API key to Vercel because the frontend does not need direct access to the database or Gemini.

The frontend sends requests to the backend, and the backend communicates with Neon and Gemini.

### 6. Automatic Deployment

Both Render and Vercel are connected to the same GitHub repository and the main branch.

- Render uses Docker to build and deploy the backend.
- Vercel uses Vite to build and deploy the frontend.
- New changes pushed to the main branch can trigger automatic deployment.

### 7. Live Links

- Frontend: https://news-studio-drab.vercel.app
- Backend: https://news-studio-backend.onrender.com
- Swagger UI: https://news-studio-backend.onrender.com/docs
- Health Check: https://news-studio-backend.onrender.com/health

### 8. Online Testing

- Loaded the initial 15 articles from the cloud database.
- Added a new article to the cloud database.
- Refreshed the website and confirmed that the new article was still saved.
- Confirmed that the database contained 16 articles.
- Tested article summarization.
- Tested headline generation.
- Tested social media post generation.
- Tested article editing.
- Tested editorial policy checking.
- Tested Smart Diff.
- Tested automatic article classification using the ML model.

All these features worked online.

### 9. Live Website Screenshot

![News Studio Live Website](../docs/live-website.png)

The screenshot shows the live application, the 16 available articles, the ML classification result, the five AI tools, and the editorial policy check result.

### 10. Limitations

- Render may take some time to start after a period of inactivity.
- Gemini and the cloud services have free-tier limits.
- The application does not currently have user authentication or role-based access control.
- The AI evaluation results may not always be accurate.

---

## Security - Future Improvements

After deploying the application online, I noticed that some security features need to be improved.

Currently, anyone can access the website, add articles, and use the AI tools.

The backend API also allows updating and deleting articles without checking user permissions.

The database requires connection credentials, but the API endpoints that access the database need additional protection.

I also learned that CORS is not an authentication or authorization system.

My next steps are:

- Add a login system.
- Add user authentication.
- Create different user roles: Admin, Editor, and Viewer.
- Protect API endpoints based on user permissions.
- Add API rate limiting.
- Improve input validation.
- Reduce prompt injection risks.
- Add security logs.
- Create a security dashboard.
- Add automatic security checks using GitHub Actions.

These security features are planned for future development and have not been implemented yet.

---

## Daily Update

Today, I focused on improving the project, adding extra features, testing the application, and updating the documentation.

I tested the frontend, backend, and PostgreSQL database locally using Docker Compose.

After that, I deployed the project online using Neon, Render, and Vercel.

I learned how to connect cloud services using environment variables and how to connect the frontend to the backend using API requests.

I also learned how to connect the backend to a cloud PostgreSQL database using psycopg and SQLAlchemy.

I tested the application online, including all five AI tools, ML classification, Smart Diff, and adding articles to the cloud database.

The application is now working both locally and online.

I also identified some security issues that I would like to improve in the next development phase.

Live Website: https://news-studio-drab.vercel.app

## Pull Requests

- [Day 7 - Polish & Demo](https://github.com/mhmadAD/news-studio/pull/7)
- [Day 7 - Online Deployment](https://github.com/mhmadAD/news-studio/pull/8)
