const port = Number(process.env.PORT || 4000)
const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
const adminAccessKey = process.env.ADMIN_ACCESS_KEY || 'admin-access-key'
const adminUsername = process.env.ADMIN_USERNAME || 'admin'
const adminPassword = process.env.ADMIN_PASSWORD || 'admin'
const projectImagesBucket = process.env.PROJECT_IMAGES_BUCKET || 'project-images'

module.exports = {
  port,
  supabaseUrl,
  supabaseServiceKey,
  adminAccessKey,
  adminUsername,
  adminPassword,
  projectImagesBucket,
}
