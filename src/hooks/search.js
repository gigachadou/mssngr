import { supabase } from "../supabaseClient";

// Search
export const searchUsers = (term) =>
    supabase.rpc("search_users", { search_term: term });