import styles from "./navBar.module.css"
const NavBar = ()=>{

    return(
        <div className={`${styles.navBar} ${styles.navFlex}`}>
            <p>Post Management System</p>
            <div className={styles.navBtnFlex}>
                <button>Home</button>
                <button>Add Post</button>
            </div>

        </div>
    )
}
export default NavBar