// Centralized Supabase client
import { createClient } from '@supabase/supabase-js';

// Vite exposes env vars via import.meta.env
const supabaseUrl = "https://hjgqclqksietrvirllel.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqZ3FjbHFrc2lldHJ2aXJsbGVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5NTQzMDUsImV4cCI6MjA3NzUzMDMwNX0.ypPfbBPM6C4abv84b9JugOCWYrK8QZGCw8ZrXQHDhPY";

// Create a single client for your app
export const supabase = createClient(supabaseUrl, supabaseKey);

// Helpers used by Admin auth (optional emailless “magic link” or OAuth could be added later)
// For this tutorial we’ll use anon reads + “temporary” login via supabase.auth.signInWithPassword.
// Create a test user in Supabase Auth for admin access.