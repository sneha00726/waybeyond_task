const User = require("../models/users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { name, email, password } = req.body;

  bcrypt
    .hash(password, 10)
    .then((hashed) => {
      return User.create({
        name,
        email,
        password: hashed
      });
    })
    .then((user) => {
      res.json(user);
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findOne({ email })
    .then((user) => {
      if (!user) {
        return res.status(400).json({ msg: "User not found" });
      }

      bcrypt.compare(password, user.password).then((match) => {
        if (!match) {
          return res.status(400).json({ msg: "Wrong password" });
        }

        const token = jwt.sign(
          { id: user._id },
          process.env.JWT_SECRET
        );

        res.json({ token });
      });
    })
    .catch((err) => {
      res.status(500).json({ msg: err.message });
    });
};