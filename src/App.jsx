import NavBar from "./components/NavBar/navBar";
import HomeRectangle from "./components/HomeRectangle/homeRectangle";
import PostsList from "./components/PostsList/PostsList";
const App = ()=>{

  return (
    <>
      <NavBar />
      <hr style={{margin:0}}></hr>
      <HomeRectangle />
      <hr style={{margin:0}}></hr>
      <PostsList></PostsList>
    </>

  )
}
export default App;