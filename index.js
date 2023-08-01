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

const verify = (req, res, next) => {
    console.log("🚀 ~ file: index.js:47 ~ verify ~ req, res, next:", req)

    const authHeader = req.header.authorization;
    if (authHeader) {
        const token = authHeader.split(" ")[1]
        jwt.verify(token, "secretKey", (error, user) => {
            if (error) {
                return res.status(403).json("token not valid")
            }
            req.user = user
            next()
        })
    } else {
        res.status(401).json("You are not authenticate")
    }
}

app.delete("/api/users/:userId", verify, (req, res) => {
    console.log("🚀 ~ file: index.js:63 ~ app.delete ~ req:", req)
    if (req.user.id === req.params.id || req.user.isAdmin) {
        res.status(200).json("user has been deleted")
    }
    else {
        res.status(403).json("You are not allowed to delete this user")
    }
})

app.listen(8000, () => {
    console.log("Backend is running on Port 8000");
});
