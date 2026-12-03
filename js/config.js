const SUPABASE_URL = "https://nzsmvekxcqtqygsvpepo.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_LoA_clO-JfHAAFv75Hwlxw_p5pEXS6L";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);