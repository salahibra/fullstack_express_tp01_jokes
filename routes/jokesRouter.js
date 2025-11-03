const express = require('express');
const router = express.Router();
const jokesController = require('../controllers/jokesController');

router.get('/list', jokesController.listJokes);
router.get('/random', jokesController.randomJoke);

module.exports = router;