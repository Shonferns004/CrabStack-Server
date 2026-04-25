const { supabase } = require('../config/supabase')
const { projectImagesBucket } = require('../config/env')
const { createHttpError } = require('./httpError')

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function dataUrlToBuffer(dataUrl) {
  const match = String(dataUrl || '').match(/^data:(.+);base64,(.+)$/)

  if (!match) {
    throw createHttpError(400, 'Invalid image payload.')
  }

  return {
    contentType: match[1],
    buffer: Buffer.from(match[2], 'base64'),
  }
}

async function ensureBucket() {
  const bucketResult = await supabase.storage.getBucket(projectImagesBucket)

  if (!bucketResult.error && bucketResult.data) {
    return
  }

  const createResult = await supabase.storage.createBucket(projectImagesBucket, {
    public: true,
    fileSizeLimit: '10MB',
  })

  if (createResult.error && !String(createResult.error.message || '').toLowerCase().includes('already')) {
    throw createHttpError(500, createResult.error.message)
  }
}

async function uploadSingleImage(file, projectSlug, index) {
  const parsed = dataUrlToBuffer(file.data)
  const extension = (parsed.contentType.split('/')[1] || 'jpg').split('+')[0]
  const safeName = slugify(file.name || `image-${index + 1}`) || `image-${index + 1}`
  const filePath = `${projectSlug}/${Date.now()}-${index + 1}-${safeName}.${extension}`

  const uploadResult = await supabase.storage
    .from(projectImagesBucket)
    .upload(filePath, parsed.buffer, {
      contentType: parsed.contentType,
      upsert: true,
    })

  if (uploadResult.error) {
    throw createHttpError(500, uploadResult.error.message)
  }

  const publicResult = supabase.storage.from(projectImagesBucket).getPublicUrl(filePath)
  return publicResult.data.publicUrl
}

async function uploadProjectImages(images, projectSlug) {
  if (!Array.isArray(images) || images.length === 0) {
    throw createHttpError(400, 'At least one project image is required.')
  }

  await ensureBucket()

  const urls = []
  for (let index = 0; index < images.length; index += 1) {
    urls.push(await uploadSingleImage(images[index], projectSlug, index))
  }

  return urls
}

module.exports = {
  slugify,
  uploadProjectImages,
}
