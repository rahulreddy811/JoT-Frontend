import './profileentrypage.css'
import { useContext, useEffect, useState } from 'react'
import api from '../api'
import { ThemeContext } from '../context/themeprovider'
import { Navigate, useNavigate } from 'react-router-dom'

function ProfilePageEntry() {

    
    const [image,setImage] = useState(null)
    const [loading,setLoading] = useState(false)
    const { theme } = useContext(ThemeContext)


    const username = sessionStorage.getItem("username")
    const navigate = useNavigate()
    const handleImage = (event) => {
        setImage(event.target.files[0] || null);
    };

   

    async function getprofileimage(params) {
        try {
            const res = await api.get('/api/profile/image',{
                responseType:'blob'
            })
            const imageUrl = URL.createObjectURL(res.data)
            setProfile(imageUrl)
        } catch (error) {
            console.log("Image retrieval error:", error.response?.data);
        }
    }

    useEffect(()=>{
        getprofileimage()
    },[])

    return (
        <>
        <div className={`profileentry ${theme}`}>
            <div className='profilepicturediv'>
                 <img src={profile} alt="profilepicture" id='profilepicture'/>
                 <h3>{username}</h3>
                 <button id='profilebtn' onClick={()=>navigate('/profile')}>View Profile</button>
            </div>
        </div>
        </>

    )
}

export default ProfilePageEntry