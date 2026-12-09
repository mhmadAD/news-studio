# Day 4 Update

Today I integrated Google Gemini API into the News Studio project and stored the API key in a .env file to keep it secure.

I created three AI endpoints:

- POST /ai/summary - Generates a two-sentence summary.
- POST /ai/headlines - Generates three alternative headlines.
- POST /ai/social - Generates posts for Facebook, X, and Instagram.

I stored each prompt in a separate file and used structured JSON outputs with Pydantic to validate the AI responses.

I connected the backend to the frontend and added three AI buttons with loading states, error handling, and separate result sections.

I also added some extra features:

- Copy buttons for AI-generated content.
- Toast notifications when copying content.
- Processing any article without saving it to the database.
- Keeping AI results when switching between articles.
- A reading progress bar.
- An improved UI design with social media icons.

I faced some issues with API timeouts and response formatting, but I managed to fix them.

I tested the endpoints using Swagger UI, tested the AI features in the frontend, and successfully completed the production build using npm run build.

I also replaced the API key and verified that the .env file is ignored by Git.

I updated the README, added the daily notes folder, pushed all changes to GitHub, and created a pull request for review.

All tested features are working correctly.

# Project: https://github.com/mhmadAD/news-studio

# Pull Request: https://github.com/mhmadAD/news-studio/pull/4