const express = require('express');
const router = express.Router();
const { getAbout, upsertAbout } = require('../controllers/aboutController');

router.get('/', getAbout);
router.put('/', upsertAbout);

module.exports = router;
