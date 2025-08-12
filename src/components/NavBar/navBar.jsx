import styles from "./navBar.module.css"
import { useNavigate } from "react-router-dom"
const NavBar = ()=>{

    const navigate = useNavigate()

    return(
        <div className={`${styles.navBar} ${styles.navFlex}`}>
            <p>Post Management System</p>
            <div className={styles.navBtnFlex}>
                <button onClick={()=>(navigate("/"))}>Home</button>
                <button onClick={()=>(navigate("/addPost"))}>Add Post</button>
            </div>

        </div>
    )
}
export default NavBar