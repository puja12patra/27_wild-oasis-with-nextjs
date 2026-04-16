//npm i @supabase/supabase-js

import {createClient}  from "@supabase/supabase-js";

//Get the supabase url from environment variable (.env) in Next js.
//supabaseUrl = 'https://ptblboatccgsccmniktl.supabase.co'
const supabaseUrl = process.env.SUPABASE_URL

// ## IN supabase Website:: Project Settings-->API Keys--->service_role secret
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0Ymxib2F0Y2Nnc2NjbW5pa3RsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzYxOTMyNCwiZXhwIjoyMDc5MTk1MzI0fQ.EH8vzYAYOEsq__Gt8Ct8UkVDiDaIVNQGT2dQNFZauLo
const supabaseKey = process.env.SUPABASE_KEY

export const supabase = createClient(supabaseUrl , supabaseKey);

