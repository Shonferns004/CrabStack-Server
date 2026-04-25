const express = require('express')
const { getPublishedProjects, getAdminProjects, createAdminProject } = require('../controllers/projectController')
const { asyncHandler } = require('../middleware/asyncHandler')
const { requireAdmin } = require('../middleware/requireAdmin')
const { requireSupabase } = require('../middleware/requireSupabase')

const router = express.Router()

router.get('/projects', requireSupabase, asyncHandler(getPublishedProjects))
router.get('/admin/projects', requireAdmin, requireSupabase, asyncHandler(getAdminProjects))
router.post('/admin/projects', requireAdmin, requireSupabase, asyncHandler(createAdminProject))

module.exports = router
