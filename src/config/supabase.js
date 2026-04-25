const { createClient } = require('@supabase/supabase-js')
const { supabaseUrl, supabaseServiceKey } = require('./env')

const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null

module.exports = { supabase }
