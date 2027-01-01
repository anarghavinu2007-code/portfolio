import Home from "./componenets/Home.jsx";
import About from "./componenets/About.jsx";
import Education from "./componenets/Education.jsx";
import Skill from "./componenets/Skill.jsx";
import Project from "./componenets/Project.jsx";
import Contact from "./componenets/Contact.jsx";
import{ BrowserRouter,Routes,Route }from 'react-router-dom'
import Navbar from "./componenets/Navbar.jsx";


function App(){
  return(
    <div>

     <BrowserRouter>
      
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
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