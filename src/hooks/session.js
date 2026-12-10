import { supabase } from "../supabaseClient";

export async function loadSession() {
    const { data } = await supabase.auth.getSession();
    return data?.session ?? null;
};


export async function fetchSession(setSession) {
    const _ = await loadSession();
    setSession(_);
};

/**
 * Gets the user's metadata and sets it through setter function
 * @param {Function} setMetadata - setter function
 */
export async function fetchUser(setMetadata) {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw new Error("Error at getting the user's metadata");
    setMetadata(data.user?.user_metadata ?? null);
};

export async function handleRedirectSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
        throw new Error(error.message);
    };
    return data;
};