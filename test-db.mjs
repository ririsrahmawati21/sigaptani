import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://avqmpxpngyyqwtjfzspj.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2cW1weHBuZ3l5cXd0amZ6c3BqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQwMDM0ODIsImV4cCI6MjA5OTU3OTQ4Mn0.7vJM9kbIY3nbo-e5rVvJHnR8roc2y9-o0ihrkFNbxFA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function testConnection() {
  console.log("Testing connection to Supabase...")
  const { data, error } = await supabase.from('laporan_panen').select('*').limit(1)
  
  if (error) {
    console.error("Supabase Error:", error.message)
    console.error("Hint: Have you created the 'laporan_panen' table?")
  } else {
    console.log("Success! Connected to DB. Data:", data)
  }
}

testConnection()
