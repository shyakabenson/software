import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from "./Includes/Home.jsx";
import Contact from "./includes/Contact";
import About from "./Includes/About";
import Navbar from "./Includes/NavBar";

const App=()=>{
    return(
        <div className="app">
            benson
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/About" element={<About />}/>
                    <Route path="/Contact" element={<Contact />}/>

                </Routes>

            
            </Router>

        </div>
    )

}
export default App;