import HomeRectangle from "../components/HomeRectangle/homeRectangle"
import NavBar from "../components/NavBar/navBar"
import PostsList from "../components/PostsList/PostsList"

const Home = ()=>{
    return(
        <div>
            <NavBar />
            <hr style={{margin:0}}></hr>
            <HomeRectangle />
            <hr style={{margin:0}}></hr>
            <PostsList></PostsList>
        </div>
    )
}
export default Home