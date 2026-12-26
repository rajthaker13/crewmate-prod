# Crewmate

Crewmate was a community builder for brands. Teams could choose discussion topics, customize a feed for their website and use posts and polls to collect customer feedback.

Read [MongoDB’s article on Crewmate and real-time customer feedback](https://www.mongodb.com/company/blog/building-ai-mongodb-optimizing-product-lifecycle-real-time-customer-data).

![Design tab on the Crewmate landing page with sample artwork and community customization options](docs/community-design.jpg)

*Local render of the React landing page with the original sample artwork and external services stubbed.*

## How post search worked

The [landing page](src/screens/login/Login.js) shows the community design options. The [Firebase functions](functions/index.js) contain the implementation of topic generation, post search and poll voting.

For a question like “Which flavors should we bring back?” the `searchPosts` handler uses OpenAI to embed the query. It searches the brand’s MongoDB collection for similar vectors in `plot_embedding` and returns up to five posts. The `voteForPoll` handler increments both the selected option’s count and the total vote count in one update.

## Archive limits

The [functions package](functions/package.json) targets Node 16 and the search code uses the older `knnBeta` operator. This archive omits credentials, indexed posts and the hosted search configuration. To experiment locally, start with sample posts and mock the embedding and database calls. Restoring search would require a compatible index and a review of the query syntax.
