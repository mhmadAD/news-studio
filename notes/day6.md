## Daily Update — Day 6

### What I completed

- Installed and tested Docker Desktop.
- Merged all five previous pull requests into the main branch.
- Created a new branch called `day6-docker`.
- Created a Dockerfile for the backend.
- Replaced SQLite with PostgreSQL.
- Updated the database configuration to use environment variables.
- Created a Docker Compose file to run the backend and PostgreSQL together.
- Created a Dockerfile for the frontend and added it to Docker Compose.
- Created `.env.example` files for the database and Gemini API configuration.
- Created a `.dockerignore` file to exclude unnecessary and sensitive files.
- Added a Docker volume to keep the database data.
- Created and restored a database backup.
- Successfully tested data persistence after removing and recreating the containers.
- Successfully built and ran the entire project using one Docker Compose command.
- Tested the frontend, article loading, and all five AI features inside Docker.
- Confirmed that all 15 articles were available after moving to PostgreSQL.
- Updated the README with step-by-step instructions for running the project with Docker.

### Challenges

- Understanding the difference between Docker images and containers.
- Understanding how Dockerfile and Docker Compose work together.
- Encountered a connection error because the Docker Engine was not running.
- Understanding how the backend connects to PostgreSQL inside Docker.
- Understanding how environment variables are passed to containers.
- Understanding how Docker volumes keep data after containers are removed.
- Encountered an error while restoring the database backup because the articles table already existed.

### Decisions and Why

- I created separate Dockerfiles for the backend and frontend because each service requires a different environment.
- I replaced SQLite with PostgreSQL as required by the assignment.
- I used Docker Compose to run and manage all three services together instead of running each service separately.
- I added a database health check to make sure PostgreSQL is ready before starting the backend.
- I used environment variables instead of writing database credentials directly in the code.
- I kept the database configuration and Gemini API configuration in separate `.env` files.
- I created `.env.example` files to help other developers configure the project without sharing sensitive information.
- I used a named Docker volume to keep the database data even after removing and recreating containers.
- I created a database backup before changing the database storage to avoid losing the existing articles.
- I used `npm ci` to install the same dependency versions defined in the package-lock.json file.
- I copied the dependency files before the source code in both Dockerfiles to benefit from Docker build caching.
- I used Vite Preview to run the built frontend for local testing.
- I excluded sensitive files and the database backup from Git and Docker Build Context.
- I chose Docker as the main way to run the project so other developers do not need to install Python, Node.js, or PostgreSQL separately.
- [Day 6 — Run Full Project with Docker Compose](https://github.com/mhmadAD/news-studio/pull/6)