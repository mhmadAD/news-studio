## Daily Update — Day 5

### What I completed

- Created an editorial policy with five rules, including definitions, examples, evaluation criteria, and exceptions.
- Implemented the `/ai/edit` and `/ai/check` endpoints.
- Created structured response schemas for both features.
- Updated the prompt loader to support the editorial policy, the original article, and the edited article.
- Improved the frontend design and added the Edit and Check features.
- Added a compliance score and displayed the status and reason for each editorial rule.
- Tested different Gemini models.
- Created 10 test cases with predefined expected results.
- Created an evaluation script to compare the model's results with my expected results.
- Achieved 98% accuracy (49 out of 50 correct results) and a 100% violation detection rate.
- Created an evaluation report and saved the actual evaluation results.
- Successfully tested an indirect prompt injection attempt.

### Challenges

- Defining clear editorial rules and avoiding overlap between them.
- Encountered a 503 error due to high demand on the AI model.
- Slow response times when using some models.
- The model sometimes summarized the article instead of editing it.
- The model sometimes removed important details and expressions of uncertainty.
- The Check feature did not detect some violations during initial testing.
- Some evaluation reasons were returned in English instead of Arabic.
- One evaluation result differed from my expected result because of a possible overlap between R1 and R2.

### Decisions and Why

- I added evaluation criteria and exceptions to each editorial rule to make the rules clearer for the model.
- I tested different Gemini models to compare response speed and output quality.
- I improved the Edit prompt to preserve important information instead of summarizing the article.
- I improved the Check prompt to evaluate factual accuracy more carefully and return reasons in the same language as the article.
- I decided to send both the original and edited articles to the Check endpoint because the model needs to compare them to evaluate factual accuracy.
- I kept the original and edited articles separate in the frontend.
- I added the violation detection rate because accuracy alone is not enough to evaluate the model.
- I kept my original expected results instead of changing them after the evaluation.
- I added instructions to treat article content as untrusted data to reduce the risk of prompt injection.
- I saved the actual evaluation results in a separate file to make them easier to review.

- [Day 5 — Editorial Policy, Edit Feature & Evaluation](https://github.com/mhmadAD/news-studio/pull/5)