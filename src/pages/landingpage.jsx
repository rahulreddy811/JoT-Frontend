
import './landingpage.css'
import { motion } from 'motion/react'
import plus from "../assets/plus.png"
import notification from "../assets/notification.gif"
import chat from "../assets/chat.gif"
import { useEffect, useRef, useState, useContext } from "react";
import notenobag from "../assets/notenobag.gif"
import Feedcard from '../components/feedcard'
import { Link, useNavigate } from 'react-router-dom'
import { EditorContent, Tiptap, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { toast } from 'sonner'
import api from '../api'
import Feednavbar from '../components/feednavbar'
import { ThemeContext } from '../context/themeprovider'
import { ChatIcon, GearSixIcon, PlusIcon, XIcon } from '@phosphor-icons/react'
import CharacterCount from '@tiptap/extension-character-count'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'


const parentcont = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.5
        }
    }
}

const heroitems = {
    hidden: {
        opacity: 0,
        scale: 0,
        y: 30
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 1 }
    }
}

function LandingPage() {
    const feedref = useRef(null)
    const fileInputRef = useRef(null);
    const [toggle, setToggle] = useState(false)
    const uploadref = useRef()
    const [image, setImage] = useState(null)
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const { theme } = useContext(ThemeContext)
    const imagePreview = image ? URL.createObjectURL(image) : null;
    const [refreshFeed, setRefreshFeed] = useState(false);

    const MAX_LENGTH = 1000

    // Tiptap editor configuration
    const editor = useEditor({
        extensions: [
            StarterKit,

            Placeholder.configure({
                placeholder: "Write your thoughts"
            }),

            CharacterCount.configure({
                limit: MAX_LENGTH
            }),

            TextStyle,
            Color
        ],

        editorProps: {
            attributes: {
                class: 'jot-editor'
            }
        }
    })

    if (!editor) {
        return null
    }

    function handleImage(e) {
        const file = e.target.files[0]

        if (!file) return
        setImage(file)
    }

    function postClickchanges() {
        editor.commands.clearContent()
        setImage(null)
        setToggle(!toggle)
    }

    async function post_notes() {
        const content = editor.getHTML()
        const type = "public"

        const formData = new FormData()
        formData.append("type",type)
        formData.append("note",content)

        if (image) {
            formData.append("postimg",image)
        }

        try {
            const res = await api.post("/notes", formData)

            const data = res.data

            console.log(data)
            console.log(data.message)

            toast.success(data.message)
            setRefreshFeed(prev => !prev);
            editor.commands.clearContent()
            setImage(null)
            setToggle(false)

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Failed to Preserve note,Try again"

            console.error(error)
            toast.error(message)
        }
    }

    function postclickhandler() {
        post_notes()
    }

    return (
        <>
            <div className={`outerfeed ${theme}`}>

                <Feednavbar />

                <div className="feedsection">

                    <div className={`selections ${theme}`}>
                        <PlusIcon
                            size={30}
                            weight='bold'
                            id='add'
                            onClick={() => setToggle(true)}
                        />

                        <ChatIcon
                            size={30}
                            weight='bold'
                            id='chat'
                        />

                        <GearSixIcon
                            size={30}
                            weight='bold'
                            id='setting'
                        />
                    </div>

                    <div className='Feed'>
                        <Feedcard refreshFeed={refreshFeed} />
                    </div>

                    {toggle && (
                        <div className="overlay">

                            <div className='closediv'>
                                <XIcon
                                    id='close'
                                    size={50}
                                    onClick={postClickchanges}
                                />
                            </div>

                            <div className="Postbox">

                                <div className="write">
                                    <EditorContent editor={editor} />
                                </div>

                                <div className='imagepost'>
                                    <input
                                        type="file"
                                        accept="image/png, image/jpeg, image/webp"
                                        ref={fileInputRef}
                                        onChange={handleImage}
                                        style={{ display: "none" }}
                                    />

                                    {image ? (
                                        <img
                                            src={imagePreview}
                                            alt="Selected image"
                                            className="image-preview"
                                        />
                                    ) : (
                                        <>
                                            <PlusIcon
                                                size={400}
                                                color='white'
                                                id='addicon'
                                                onClick={() => fileInputRef.current?.click()}
                                            />

                                            <p>Add images to your thoughts</p>
                                        </>
                                    )}

                                </div>
                                <div className='Post'>
                                    <button type="button" onClick={postclickhandler}>
                                        Post
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}

                </div>
            </div>
        </>
    )
}

export default LandingPage
