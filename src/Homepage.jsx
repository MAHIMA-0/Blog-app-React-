import {Link} from 'react-router-dom';

function Homepage(){
    return(
        <>
        <h1>WELCOME TO THE BLOGGING PLATFORM</h1>
        <Link to='/formpage'>Form</Link><br/>
        <Link to='/blogs'>Blogs</Link>
        </>
    );
}
export default Homepage;
