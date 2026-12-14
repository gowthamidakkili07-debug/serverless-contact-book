const AWS = require("aws-sdk");

const dynamo = new AWS.DynamoDB.DocumentClient({
    region: "us-east-1"
});

module.exports = dynamo;