## Day 3 – Daily Update

### What I Completed

Today, I worked on training my first machine learning model.

I used the articles from Day 1 and added more articles to have a total of 30. I manually classified them into three categories (Politics, Sports, and Technology), with 10 articles for each category.

I created a Jupyter Notebook and used Pandas to load the dataset and check for missing values and duplicates.

After that, I split the data into 80% for training and 20% for testing. I used TF-IDF to convert the text into 6265 numerical features.

I trained two models, Multinomial Naive Bayes and Logistic Regression, and compared their results. I also created a confusion matrix for each model.

### Results

Both models achieved 100% accuracy. They correctly classified all 6 testing articles, so there were no mistakes in the testing results.

I also tested MultinomialNB on a new sentence about football, and it correctly predicted Sports.

However, I think 30 articles are not enough to judge the performance of the models because the testing data contains only 6 articles. Using more articles with different topics would give us a better evaluation.

### Challenges

I had a problem with the Python interpreter in VS Code because it was using the backend virtual environment instead of the ML environment. I solved this problem by selecting the correct interpreter.

Another thing I needed to understand was how the model learns from the training data without seeing the testing data during training.

### Decisions and Reasons

- I used a separate virtual environment for ML to avoid mixing its libraries with the backend libraries.
- I created a separate dataset because I wanted to keep the original Day 1 dataset without changes.
- I used 10 articles for each category to keep the dataset balanced.
- I used the same training and testing data for both models to compare them under the same conditions.

I also changed the order of the steps mentioned in the assignment:

Assignment: Vectorize → Split → Train → Accuracy.

My implementation: Split → Vectorize → Train → Accuracy.

The reason is that if I fit the vectorizer before splitting the data, it will learn the vocabulary and IDF weights from both the training and testing data. This can cause data leakage.

So I split the data first, used `fit_transform()` on the training data, and used `transform()` on the testing data.

### What I Learned

Today, I understood what it actually means for a machine learning model to learn from data.

I learned how to convert text into numbers, how to train a model, and the difference between training, prediction, and evaluation.

I also understood the difference between Multinomial Naive Bayes, which learns statistical relationships, and Logistic Regression, which learns weights and biases through optimization.

I completed both the Core and Stretch assignments, updated the README, and created the Pull Request.

### Pull Request

https://github.com/mhmadAD/news-studio/pull/3



________________________________________________________________

# DevOps - Day 3: Containers and Networking

## Virtual Machines vs. Containers:

- ## Virtual Machine (VM):

A virtual machine is a virtual computer that runs using a hypervisor.The hypervisor can run directly on the hardware or on an existing operating system. Each virtual machine has its own operating system, kernel, and system files.

- ## Containers:

A container is an isolated environment that contains an application and its dependencies.

Containers running on the same host share the same kernel.

Containers are usually lighter and faster to start than virtual machines.

### When I would choose a VM:

I would choose a VM if I needed to run another operating system on the same computer to use apps that do not work on my current operating system.

### When I would choose a Container:

I would choose containers if I needed to run 20 backend apps with different Python versions and libraries on the same Linux server.

Each application would have its own isolated environment while sharing the same kernel, which reduces resource usage.




## Request Flow in News Studio

![Request Flow in News Studio](../docs/request-flow.jpg)

This diagram shows the proposed request flow in News Studio using NGINX as a reverse proxy.


## Why does a smaller image matter?

A smaller Docker image uses less storage space, is faster to push and pull, and helps make deployment faster. It also improves security by removing unnecessary packages and tools.