import { Children, createContext, useContext, useEffect,useState } from "react";
import api from "../api";

const ProfileContext = createContext()

export const ProfileProvider = ({ children }) => {

    const [profile, setProfile] = useState(false)

    useEffect(() => {

        const getProfile = async () => {

            try {
                const res = await api.get('/api/profile/image', {
                    responseType: 'blob'
                })

                const profileimage = URL.createObjectURL(res.data)
                setProfile(profileimage)

            } catch (error) {
                 console.log("Image retrieval error:", error.response?.data);
            }

        }
        getProfile()
    },[])

    return(
        <ProfileContext.Provider value={{setProfile,profile}}>
            {children}
        </ProfileContext.Provider>
    )
}

export const userProfile = () => useContext(ProfileContext)