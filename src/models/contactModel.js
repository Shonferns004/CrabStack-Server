const { supabase } = require('../config/supabase')

async function createContact(contact) {
  return supabase
    .from('contacts')
    .insert([contact])
    .select('id, created_at')
    .single()
}

async function listContacts() {
  return supabase
    .from('contacts')
    .select('id, name, email, project_type, budget, brief, created_at')
    .order('created_at', { ascending: false })
}

module.exports = {
  createContact,
  listContacts,
}
