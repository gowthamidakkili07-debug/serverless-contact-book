const dynamo = require("./dynamoClient");

exports.handler = async () => {
    const params = {
        TableName: "Contacts"
    };

    const data = await dynamo.scan(params).promise();

    return {
        statusCode: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify(data.Items),
        isBase64Encoded: false
    };
};