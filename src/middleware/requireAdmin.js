const { adminAccessKey } = require('../config/env')
const { createHttpError } = require('../utils/httpError')

function requireAdmin(request, _response, next) {
  if (!adminAccessKey) {
    next(createHttpError(500, 'ADMIN_ACCESS_KEY is not configured.'))
    return
  }

  if (request.headers['x-admin-key'] !== adminAccessKey) {
    next(createHttpError(401, 'Unauthorized admin request.'))
    return
  }

  next()
}

module.exports = { requireAdmin }
