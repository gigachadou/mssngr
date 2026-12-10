import { supabase } from "../supabaseClient";
// Auth
export const signOut = () => supabase.auth.signOut();

// Users
export const getUsers = () =>
    supabase.from("profiles").select("id, full_name");

export const getFriends = () => supabase.rpc("get_friends");
