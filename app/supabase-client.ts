import {createClient} from '@supabase/supabase-js'

const SUPABASE_URL = "https://bfzuwwawktvnjfkgkybi.supabase.co";
const SUPABASE_ANON_KEY = 
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmenV3d2F3a3R2bmpma2dreWJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTc1NjcsImV4cCI6MjA3OTAzMzU2N30.0vtD6h2QwMkpUoCcKDZFYPRFEDooXdftHxIfTT2Mv8E";


export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);