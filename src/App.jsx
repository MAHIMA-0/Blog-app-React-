import {BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Homepage from './Homepage';
import Formpage from './Formpage';
import Blogs from './Blogs';
function App(){
  return(
    <Router>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/formpage' element={<Formpage/>}/>
        <Route path='/blogs' element={<Blogs/>}/>
      </Routes>
    
    </Router>

  );
}
export default App;