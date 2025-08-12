import { useEffect, useState } from "react"
import styles from "./PostCard.module.css"
import {reactions} from "../../db"

const PostCard = ({post})=>{

    const [showReaction,setShowReaction] = useState(false)
    const [chosenReactions, setChosenReactions] = useState([])

 
  useEffect(() => {
    if (post.reactions) {
      setChosenReactions(post.reactions);
    }
  }, [post.reactions]);


    const reactionsDb = reactions.filter((reaction)=>{
        return !chosenReactions.some((postReaction)=>(postReaction.title===reaction.title))
    })


    const handleAddReaction = (e)=>{
        const selectedReactions = Array.from(e.target.selectedOptions).map((op)=>op.value)
        let x = []

        const newReactions = selectedReactions.map((selectedReaction)=>(reactions.find((reaction)=>(reaction.title===selectedReaction))))

        post.reactions=  [...(post.reactions || []),...newReactions]
        setChosenReactions((prev)=>([...prev,...newReactions]))

        console.log("postReactions", post.reactions)
        console.log("chosen", chosenReactions)

        e.target.value = ''

    }
    return(
        <div className={styles.postCard}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.content}</p>
            <p>postReaction:</p>
            {showReaction && chosenReactions.map((reaction,index)=>(
                <p key={index}>{reaction.title}</p>
            ))}
            <button onClick={()=>(setShowReaction((prevState)=>(!prevState)))}>Show Reactions</button>
            <p>Add Reactions</p>
            <select multiple style={{ minHeight: '50px' }} onChange={handleAddReaction}>
                {reactionsDb.map((reaction,index)=>(
                    <option key={index}>{reaction.title}</option>
                ))}
            </select>
        </div>
    )
}
export default PostCard