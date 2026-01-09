
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://okbcpisnvopcbhegwydm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rYmNwaXNudm9wY2JoZWd3eWRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc5NDEwMDEsImV4cCI6MjA4MzUxNzAwMX0.pKmxcAIE5J9u2n4jXtvCEkqKGGdPEA7e_52LdFijxc0'

export const supabase = createClient(supabaseUrl, supabaseKey)
