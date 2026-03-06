import React  from 'react';
import {Link,withRouter} from 'react-router-dom';


const Header = ({ className }) => {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary justify-content-between">
        
        <div className="container">
            <h1><Link to={'/'}>Axios redux y demas</Link></h1>
         </div>



        <Link to={"/productos/nuevo"} className="btn btn-danger nuevo-post d-block d-md-inline-block">Agregar  producto</Link>
      </nav> 
    );
};
 
export default withRouter(Header);

