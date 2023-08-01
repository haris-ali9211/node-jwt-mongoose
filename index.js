const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const user = [
    {
        id: 1,
        name: "Jon",
        password: "wareWolf1",
        isAdmin: true,
    },
    {
        id: 2,
        name: "snow",
        password: "wareWolf2",
        isAdmin: false,
    },
];

app.post("/api/login", (req, res) => {
    const { userName, password } = req.body;

    const findUser = user.find((u) => {
        return u.name === userName && u.password == password;
    });

    if (findUser) {
        const accessToken = jwt.sign(
            {
                id: findUser.id,
                isAdmin: findUser.isAdmin,
            },
            "secretKey"
        );
        res.status(200).json({
            userName: findUser.name,
            isAdmin: findUser.isAdmin,
            accessToken: accessToken
        });
    } else {
        res.status(400).json("userName and password not found");
    }
});

app.listen(8000, () => {
    console.log("Backend is running on Port 8000");
});
