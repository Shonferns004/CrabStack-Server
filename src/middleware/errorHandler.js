function errorHandler(error, _request, response, _next) {
  response.status(error.status || 500).json({
    error: error.message || 'Internal server error.',
  })
}

module.exports = { errorHandler }
