const { supabase } = require('../config/supabase')

function getHealth(_request, response) {
  response.json({
    ok: true,
    supabaseConfigured: Boolean(supabase),
    date: new Date().toISOString(),
  })
}

module.exports = { getHealth }
