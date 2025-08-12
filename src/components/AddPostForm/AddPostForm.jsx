import { useState } from "react"
import posts from "../../db"
import styles from "./AddPostForm.module.css"

const AddPostForm = ()=>{

    const [postTitle, setPostTitle] = useState("")
    const [postContent, setPostContent] = useState("")

    function handleSubmit(e){
        e.preventDefault()

        const post = {
            id:posts.length+1,
            title:postTitle,
            content: postContent
        }
        posts.push(post)
        console.log(posts)
        
    }
    return(
        <div className={styles.addPostDiv}>
            <form onSubmit={handleSubmit}>
                <div className={styles.addPostFormDiv}>
                    <p>Post Title:</p>
                    <input 
                        type="text"
                        placeholder = "Post Title"
                        value={postTitle}
                        onChange={(e)=>(setPostTitle(e.target.value))}
                        required
                    />
                    <p>Post Content</p>
                    <input
                        type="text"
                        placeholder="Post Content"
                        value={postContent}
                        onChange={(e)=>(setPostContent(e.target.value))}
                        required
                    />
                    
                    <br/>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}
export default AddPostForm