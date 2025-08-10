import styles from "./PostsList.module.css"
import posts from "../../db"
import PostCard from "../PostCard.jsx/PostCard"
const PostsList = ()=>{

    return(
        <div className={styles.postsFlex}>
            {posts.map((post,index) => (
                <PostCard post={post} key={index}></PostCard>            
            ))}
        </div>
    )
}
export default PostsList