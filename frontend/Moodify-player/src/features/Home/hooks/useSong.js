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
            if (data?.song) {
                setsong(data.song);
            }
        } catch (e) {
            console.error("Failed to fetch song", e);
        } finally {
            setLoading(false);
        }
    }

    return ({Loading,song,handleGetSong})
}