const { supabase } = require('../config/supabase')
const { createHttpError } = require('../utils/httpError')

function requireSupabase(_request, _response, next) {
  if (!supabase) {
    next(createHttpError(500, 'Supabase is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'))
    return
  }

  next()
}

module.exports = { requireSupabase }
