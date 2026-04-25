const { createProject, listAdminProjects, listPublishedProjects } = require('../models/projectModel')
const { createHttpError } = require('../utils/httpError')
const { slugify, uploadProjectImages } = require('../utils/projectImages')

async function normalizeProject(payload) {
  const title = String(payload.title || '').trim()
  const category = String(payload.category || '').trim().toLowerCase()
  const label = String(payload.label || '').trim()
  const excerpt = String(payload.excerpt || '').trim()
  const project_url = String(payload.project_url || '').trim()
  const slug = String(payload.slug || slugify(title)).trim()
  const images = Array.isArray(payload.images) ? payload.images : []

  if (!title || !category || !label || !excerpt) {
    throw createHttpError(400, 'title, category, label, excerpt, and images are required.')
  }

  const uploadedImages = await uploadProjectImages(images, slug)
  const [image_url, ...additional_images] = uploadedImages

  return {
    title,
    slug,
    category,
    label,
    excerpt,
    image_url,
    additional_images,
    project_url,
    featured: Boolean(payload.featured),
    is_published: payload.is_published !== false,
    sort_order: Number(payload.sort_order || 0),
  }
}

async function getPublishedProjects(_request, response) {
  const { data, error } = await listPublishedProjects()

  if (error) {
    throw createHttpError(500, error.message)
  }

  response.json({ projects: data || [] })
}

async function getAdminProjects(_request, response) {
  const { data, error } = await listAdminProjects()

  if (error) {
    throw createHttpError(500, error.message)
  }

  response.json({ projects: data || [] })
}

async function createAdminProject(request, response) {
  const project = await normalizeProject(request.body)
  const { data, error } = await createProject(project)

  if (error) {
    throw createHttpError(500, error.message)
  }

  response.status(201).json({
    success: true,
    project: data,
  })
}

module.exports = {
  getPublishedProjects,
  getAdminProjects,
  createAdminProject,
}
