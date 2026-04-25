const { adminUsername, adminPassword, adminAccessKey } = require('../config/env')
const { createHttpError } = require('../utils/httpError')

function login(request, response, next) {
  const username = String(request.body.username || '').trim()
  const password = String(request.body.password || '').trim()

  if (username !== adminUsername || password !== adminPassword) {
    next(createHttpError(401, 'Invalid username or password.'))
    return
  }

  response.json({
    success: true,
    token: adminAccessKey,
    user: {
      username: adminUsername,
    },
  })
}

module.exports = { login }
