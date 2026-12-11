# Day 7 - Polish & Demo

## What I Completed

- Improved the frontend design and editorial dashboard.
- Integrated the trained Machine Learning model into the main application.
- Added automatic article classification into Politics, Sports, and Technology.
- Added Smart Diff to compare the original and edited articles.
- Tested the application using Docker Compose.
- Tested all five AI features.
- Updated the main README and added a screenshot.

## What I Learned

- How to save and load a trained Machine Learning model using Joblib.
- How to connect a Machine Learning model to FastAPI.
- How to display classification results and probabilities in React.
- How to compare two texts using the diff library.
- How to test and prepare a complete application for final delivery.

## Challenges

- Some Gemini API requests were slow or failed.
- VS Code could not resolve some Python imports because the project uses different virtual environments.
- I fixed the Python environment issues and successfully tested the AI features again.

## Technical Decisions

- I used Logistic Regression for article classification.
- I saved the trained model instead of training it every time the application starts.
- I implemented text comparison locally without additional AI API requests.
- I kept the original and edited articles separate.
- I decided to postpone online deployment because free hosting limitations may affect application performance.

## Daily Update

Today, I focused on improving the project, adding extra features, testing the application, and updating the documentation.

The frontend, backend, and PostgreSQL database are running together using Docker Compose.

## Pull Request

[Day 7 Pull Request](https://github.com/mhmadAD/news-studio/pull/7)