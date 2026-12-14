const dynamo = require("./dynamoClient");

exports.handler = async (event) => {
    console.log("EVENT:", event);

    
    const id = event.pathParameters?.id;

    let body = {};

    if (event.body) {
        try {
            body = typeof event.body === "string"
                ? JSON.parse(event.body)
                : event.body;
        } catch (e) {
            console.log("Parse error");
        }
    }

    const { name, email, phone } = body;

    if (!id) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing ID" })
        };
    }

    const params = {
        TableName: "Contacts",
        Key: { id },
        UpdateExpression: "set #n = :name, email = :email, phone = :phone",
        ExpressionAttributeNames: { "#n": "name" },
        ExpressionAttributeValues: {
            ":name": name,
            ":email": email,
            ":phone": phone
        }
    };

    await dynamo.update(params).promise();

    return {
        statusCode: 200,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ message: "Contact updated" })
    };
};