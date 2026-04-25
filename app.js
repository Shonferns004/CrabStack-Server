require('dotenv').config()

const express = require('express')
const cors = require('cors')
const apiRoutes = require('./src/routes')

const app = express()

app.use(cors())
app.use(express.json({ limit: '35mb' }))
app.use('/api', apiRoutes)

module.exports = app
