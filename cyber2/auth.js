const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/User");

router.post("/register", async (req, res) => {
    const user = await User.create(req.body);
    res.json({ message: "User created", user });
});

router.post("/login", async (req, res) => {
    const user = await User.findOne({ username: req.body.username });

    if (!user) return res.status(400).json({ error: "User not found" });

    const valid = await bcrypt.compare(req.body.password, user.password);

    if (!valid) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ username: user.username }, "SECRETKEY");

    res.json({ token });
});

module.exports = router;
