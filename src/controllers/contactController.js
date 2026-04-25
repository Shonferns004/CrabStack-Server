const { createContact, listContacts } = require('../models/contactModel')
const { createHttpError } = require('../utils/httpError')

async function submitContact(request, response) {
  const name = String(request.body.name || '').trim()
  const email = String(request.body.email || '').trim()
  const project_type = String(request.body.type || '').trim()
  const budget = String(request.body.budget || '').trim()
  const brief = String(request.body.brief || '').trim()

  if (!name || !email || !project_type || !budget || !brief) {
    throw createHttpError(400, 'All contact form fields are required.')
  }

  const { data, error } = await createContact({ name, email, project_type, budget, brief })

  if (error) {
    throw createHttpError(500, error.message)
  }

  response.status(201).json({
    success: true,
    message: 'Contact stored successfully.',
    contact: data,
  })
}

async function getContacts(_request, response) {
  const { data, error } = await listContacts()

  if (error) {
    throw createHttpError(500, error.message)
  }

  response.json({ contacts: data || [] })
}

module.exports = {
  submitContact,
  getContacts,
}
