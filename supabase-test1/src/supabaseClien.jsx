import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xqukidmqutedghausjjv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxdWtpZG1xdXRlZGdoYXVzamp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2NzAxMDQsImV4cCI6MjA3MTI0NjEwNH0.ZHAT-isrN4MFwFrcAPqN_GIrbmnAxcfgbKJIDH7RM-w';

export const supabase = createClient( supabaseUrl, supabaseAnonKey);