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

export async function updateFullName(full_name) {
    const { data: { session }, error: sessionError } =
        await supabase.auth.getSession();

    if (sessionError) return { data: null, error: sessionError };

    const { data, error } = await supabase
        .from("profiles")
        .update({ full_name })
        .eq("id", session.user.id)
        .select()
        .single();

    return { data, error };
}
