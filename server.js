const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/calculate", (req, res) => {
    const { num1, num2, operator } = req.body;

    const a = Number(num1);
    const b = Number(num2);

    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                return res.status(400).json({
                    error: "Cannot divide by zero"
                });
            }
            result = a / b;
            break;

        default:
            return res.status(400).json({
                error: "Invalid operator"
            });
    }

    res.json({ result });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});