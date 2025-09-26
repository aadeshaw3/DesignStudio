import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gfunnmsrawhvwdnggnju.supabase.co'; // Replace with your Supabase project URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdmdW5ubXNyYXdodndkbmdnbmp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4NjUxMDYsImV4cCI6MjA3NDQ0MTEwNn0.8gN7akNxkxW_bNmsI1VoaCHoO3zcjQ_fH7-5lOkJC5Y'; // Replace with your public anon key from Supabase dashboard

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;