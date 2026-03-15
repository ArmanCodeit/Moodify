import { createContext } from "react";
import { useState } from "react";
export const SongContext = createContext()

export const SongContextProvider = ({children}) => {

    const [song, setsong] = useState({
        "url": "https://ik.imagekit.io/tpcezexegu/cohort-2/moodify/songs/Vaaste_-_PagalNew__F800jxqmf.mp3",
        "posterUrl": "https://ik.imagekit.io/tpcezexegu/cohort-2/moodify/posters/Vaaste_-_PagalNew__8u5HJSqCNW.jpeg",
        "title": "Vaaste - PagalNew ",
        "mood": "sad"
    })


    const [Loading, setLoading] = useState(false)

    return (
        <SongContext.Provider value={{Loading, setLoading, song, setsong}}>
            {children}
        </SongContext.Provider>
    )
}