const { supabase } = require('../config/supabase')

async function listPublishedProjects() {
  return supabase
    .from('projects')
    .select('id, title, slug, category, label, excerpt, image_url, additional_images, project_url, featured, sort_order, created_at')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
}

async function listAdminProjects() {
  return supabase
    .from('projects')
    .select('id, title, slug, category, label, excerpt, image_url, additional_images, project_url, featured, is_published, sort_order, created_at')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
}

async function createProject(project) {
  return supabase
    .from('projects')
    .insert([project])
    .select('id, title, slug, category, label, excerpt, image_url, additional_images, project_url, featured, is_published, sort_order, created_at')
    .single()
}

module.exports = {
  listPublishedProjects,
  listAdminProjects,
  createProject,
}
