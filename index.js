import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(30000, () => {
    console.log("O servidor está aberto na porta 3000");
});
