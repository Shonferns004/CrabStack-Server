const express = require('express')
const healthRoutes = require('./healthRoutes')
const authRoutes = require('./authRoutes')
const contactRoutes = require('./contactRoutes')
const projectRoutes = require('./projectRoutes')
const { errorHandler } = require('../middleware/errorHandler')

const router = express.Router()

router.use(healthRoutes)
router.use(authRoutes)
router.use(contactRoutes)
router.use(projectRoutes)
router.use(errorHandler)

module.exports = router
