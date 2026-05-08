const router = require("express").Router();
const auth = require("../controllers/controller_auth");

router.post("/register", auth.register);
router.post("/login", auth.login);

module.exports = router;
