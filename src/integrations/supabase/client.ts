import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fyfruijvrcrdqqolyipa.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ5ZnJ1aWp2cmNyZHFxb2x5aXBhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNzk0NzksImV4cCI6MjEwMTY1NTQ3OX0.rk2CuorbSHKQeqslD-rBuQDkf9c_2f_YW7y7JHulJV8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey)