import { supabase } from "../supabaseClient";
// Auth
export const signOut = () => supabase.auth.signOut();

// Users
export const getUsers = () =>
    supabase.from("profiles").select("id, full_name");

export const getFriends = () => supabase.rpc("get_friends");

export const getUserByUsername = async (username) =>
    await supabase.rpc("get_user_by_username", {
        p_username: username
    });

export const getUserById = async (userId) =>
    await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
