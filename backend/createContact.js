const dynamo = require("./dynamoClient");

exports.handler = async (event) => {
    let body;

    if (typeof event.body === "string") {
        try {
            body = JSON.parse(event.body);
        } catch (e) {
            return {
                statusCode: 400,
                headers: { "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify({ message: "Invalid JSON input" })
            };
        }
    } else if (typeof event.body === "object") {
        body = event.body;
    } else {
        body = {};
    }

    const { name, email, phone } = body;

    if (!name || !email || !phone) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing fields" })
        };
    }

    const params = {
        TableName: "Contacts",
        Item: {
            id: Date.now().toString(),
            name,
            email,
            phone
        }
    };

    try {
        await dynamo.put(params).promise();

        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Contact created" })
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Error saving contact" })
        };
    }
};