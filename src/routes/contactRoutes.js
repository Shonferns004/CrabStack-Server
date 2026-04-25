const express = require('express')
const { submitContact, getContacts } = require('../controllers/contactController')
const { asyncHandler } = require('../middleware/asyncHandler')
const { requireAdmin } = require('../middleware/requireAdmin')
const { requireSupabase } = require('../middleware/requireSupabase')

const router = express.Router()

router.post('/contacts', requireSupabase, asyncHandler(submitContact))
router.get('/admin/contacts', requireAdmin, requireSupabase, asyncHandler(getContacts))

module.exports = router
