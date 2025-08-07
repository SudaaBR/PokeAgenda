import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://jvsgsslcfjiiflexypze.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2c2dzc2xjZmppaWZsZXh5cHplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2MDAxMDksImV4cCI6MjA3MDE3NjEwOX0.nzEluL2VzLicvG_RZTfndUejVrvv3jhLYt19J23PO4g'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
