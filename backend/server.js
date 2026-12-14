const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
// Import your lambda files
const create = require("./createContact");
const get = require("./getContacts");
const update = require("./updateContact");
const del = require("./deleteContact");

// CREATE
app.post("/contacts", async (req, res) => {
    const result = await create.handler({
        body: JSON.stringify(req.body)
    });
    res.status(result.statusCode).send(JSON.parse(result.body));
});

// READ
app.get("/contacts", async (req, res) => {
    const result = await get.handler({});
    res.status(result.statusCode).send(JSON.parse(result.body));
});

// UPDATE
app.put("/contacts/:id", async (req, res) => {
    const result = await update.handler({
        pathParameters: { id: req.params.id },
        body: JSON.stringify(req.body)
    });
    res.status(result.statusCode).send(JSON.parse(result.body));
});

// DELETE
app.delete("/contacts/:id", async (req, res) => {
    const result = await del.handler({
        pathParameters: { id: req.params.id }
    });
    res.status(result.statusCode).send(JSON.parse(result.body));
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));