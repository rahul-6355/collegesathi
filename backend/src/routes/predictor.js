const express = require('express');
const { predictColleges } = require('../controllers/predictorController');

const router = express.Router();

router.get('/', predictColleges);

module.exports = router;
