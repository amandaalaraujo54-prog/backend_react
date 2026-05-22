const express = require('express');
const router = express.Router();

const CidadeController = require('../controller/CidadeController');

router.post('/', CidadeController.create);
router.get('/all', CidadeController.all);

module.exports = router;