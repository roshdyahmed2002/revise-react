import { useState } from "react"
import styles from "./PostCard.module.css"
const PostCard = ({post})=>{

    const [showReaction,setShowReaction] = useState(false)

    let reactions = post.reactions

    if(!showReaction){
        reactions = []
    }

    return(
        <div className={styles.postCard}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.content}</p>
            <p>Reactions:</p>
            {reactions.map((reaction,index)=>(
                <p key={index}>{reaction.title}</p>
            ))}
            <button onClick={()=>(setShowReaction((prevState)=>(!prevState)))}>Show Reactions</button>

        </div>
    )
}
export default PostCard