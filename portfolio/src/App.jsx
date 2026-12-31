import Home from "./componenets/home.jsx";
import About from "./componenets/about.jsx";
import Education from "./componenets/education.jsx";
import Skill from "./componenets/skill.jsx";
import Project from "./componenets/project.jsx";
import Contact from "./componenets/contact.jsx";
import{ BrowserRouter,Routes,Route }from 'react-router-dom'
import Navbar from"./components/navbar.jsx";


function App(){
  return(
    <div>

     <BrowserRouter>
      
      <Navbar/>
      <Routes>
        <Route Path='/' element={<Home/>}/>
        <Route Path='/About' element={<About/>}/>
        <Route path='/Education' element={<Education/>}/>
        <Route path='/Skill' element={<Skill/>}/>
        <Route path='/project' element={<Project/>}/>
        <Route path='/Contact' element={<Contact/>}/>


      </Routes>
      </BrowserRouter>
    
    
    </div>
  )
}
export default App;