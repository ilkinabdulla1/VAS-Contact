const express = require("express");
const router = express.Router();
const user = require("../../controller/user");

router.route('/')
    .get(user.getAllUsers)
    .post(user.createUser);

router.route('/:id')
    .get(user.getUser)
    .put(user.updateUser)
    .delete(user.deleteUser);

module.exports = router;