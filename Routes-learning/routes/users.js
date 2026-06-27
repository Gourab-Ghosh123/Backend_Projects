const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {getProfile} = require("../controllers/getProfile");

router.get("/" , (req , res) => {
res.send("all users");
});

router.get("/:id" , (req , res) => {
    res.send("Single Users");
});

router.get("/profile" ,
    auth , getProfile
);

module.exports = router;