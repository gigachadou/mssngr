import { supabase } from "../supabaseClient";

export const createPost = async (header, content) => {
    return await supabase
        .from("posts")
        .insert({
            header,
            content
        })
        .select()
        .single();
};

export const getPosts = async (limit = 10, cursor = null) => {
    let query = supabase
        .from("posts")
        .select(`
            *,
            profiles (
                username,
                full_name
            )
        `)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(limit);

    if (cursor) {
        query = query.or(
            `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
        );
    }

    return await query;
};

export const getUserPosts = async (userId, limit = 10, cursor = null) => {
    let query = supabase
        .from("posts")
        .select(`
            *,
            profiles (
                username,
                full_name
            )
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(limit);

    if (cursor) {
        query = query.or(
            `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
        );
    }

    return await query;
};