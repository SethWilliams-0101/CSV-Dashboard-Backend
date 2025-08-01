const express = require("express");
const multer = require("multer");
const { getUsers, uploadCSV } = require("../controllers/userController");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getUsers);
router.post("/upload", upload.single("file"), uploadCSV);

module.exports = router;
