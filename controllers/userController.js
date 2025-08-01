const User = require("../models/User");
const parseAndSaveFile = require("../utils/csvParser");

const getUsers = async (req, res) => {
    const { page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;
    const users = await User.find()
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 });
    const total = await User.countDocuments();
    res.json({ users, total });
};

const uploadCSV = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }
        const count = await parseAndSaveFile(req.file.path, req.file.originalname);
        res.json({
            message: `${req.file.originalname} uploaded successfully. ${count} records processed.`
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getUsers, uploadCSV };
