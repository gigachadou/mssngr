import { supabase } from "../supabaseClient";

// Friends
export const sendRequest = (friendId) =>
    supabase.from("friendships").insert({ addressee_id: friendId });

export const acceptRequest = async (friendId) => {
    const { data: { session } } = await supabase.auth.getSession();

    return supabase
        .from("friendships")
        .update({ status: "accepted" })
        .match({ requester_id: friendId, addressee_id: session?.user.id })
        .select();
};


export const removeFriend = async (friendId) => {
    const { data: { session } } = await supabase.auth.getSession();
    const myId = session?.user.id;

    return supabase
        .from("friendships")
        .delete()
        .or(
            `and(requester_id.eq.${myId},addressee_id.eq.${friendId}),and(requester_id.eq.${friendId},addressee_id.eq.${myId})`
        );
};

export const getFriendships = () =>
    supabase
        .from("friendships")
        .select("status, requester:profiles!requester_id(id, full_name), addressee:profiles!addressee_id(id, full_name)");
