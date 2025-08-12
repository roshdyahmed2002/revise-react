import NavBar from "./components/NavBar/navBar";
import HomeRectangle from "./components/HomeRectangle/homeRectangle";
import PostsList from "./components/PostsList/PostsList";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddPost from "./pages/AddPost";
const App = ()=>{

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/addPost" element={<AddPost/>}/>
      </Routes>
    </>

  )
}
export default App;