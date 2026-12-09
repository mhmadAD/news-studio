**Day 2 Update**

Today I built the frontend using React, TypeScript and Vite and connected it to the FastAPI backend.

I displayed the articles with their titles, sources and full content. I also added loading and error states and RTL support for Arabic content.

I completed both optional tasks by adding a form for new articles and using React Router to create a separate URL for each article.

During the assignment, I faced some issues:

- A CORS issue between the frontend and backend, which I fixed using CORSMiddleware.
- On Day 1, I saved only short summaries in the article body instead of the full content. I corrected this by updating all 15 articles in the JSON file.
- I faced a synchronization issue between the JSON file and the SQLite database. I updated the seed.py file to update existing articles instead of only adding new ones.
- I also fixed a data type issue in the article body and removed extra articles from the database.

These issues helped me better understand how the frontend, backend and database work together.

I tested the application, ran `npm run build` successfully without errors, updated the README and pushed all changes to GitHub.

The pull request is ready for review, with a screenshot of the application.

Pull Request:
https://github.com/mhmadAD/news-studio/pull/2