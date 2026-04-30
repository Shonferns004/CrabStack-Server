const express = require('express')
const { getHealth, getHelloWorld } = require('../controllers/healthController')

const router = express.Router()

router.get('/health', getHealth)
router.get('/hello-world', getHelloWorld)

module.exports = router
