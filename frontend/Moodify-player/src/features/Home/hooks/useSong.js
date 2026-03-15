import { getSong } from "../service/song.api";
import { useContext } from "react";
import { SongContext } from "../song.context";

export const useSong = () => {
    const context = useContext(SongContext);

    const {Loading,setLoading,song,setsong} = context;

    async function handleGetSong({mood}){
        setLoading(true);
        try {
            const data = await getSong({mood});
            console.debug("fetched song for mood", mood, data);

            if (data?.song) {
                setsong(data.song);
                return data.song;
            }

            console.warn("No song returned for mood", mood);
            return null;
        } catch (e) {
            console.error("Failed to fetch song", e);
            return null;
        } finally {
            setLoading(false);
        }
    }

    return ({Loading,song,handleGetSong})
}