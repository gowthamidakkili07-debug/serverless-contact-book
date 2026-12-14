const dynamo = require("./dynamoClient");

exports.handler = async (event) => {
    console.log("EVENT:", event);

    const id = event.pathParameters?.id;

    if (!id) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing ID" })
        };
    }

    const params = {
        TableName: "Contacts",
        Key: { id }
    };

    await dynamo.delete(params).promise();

    return {
        statusCode: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ message: "Contact deleted" })
    };
};