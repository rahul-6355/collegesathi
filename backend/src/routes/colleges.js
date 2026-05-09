const express = require('express');
const { getColleges, getCollegeById, compareColleges } = require('../controllers/collegeController');

const router = express.Router();

router.get('/compare', compareColleges);
router.get('/', getColleges);
router.get('/:id', getCollegeById);

module.exports = router;
