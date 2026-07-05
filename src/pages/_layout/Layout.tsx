import { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './ui/Layout.css';
import AppContext from '../../features/_context/AppContext';

export default function Layout() {
    const {cart} = useContext(AppContext);

    return <>    
    <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
        <div className="container-fluid">
            <Link className="navbar-brand" to="/">darknet</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse d-flex justify-content-between" id="navbarSupportedContent">
                <ul className="navbar-nav mb-2 mb-lg-0">
                    <li className="nav-item">
                        <Link to="/" className="nav-link"><i className="bi bi-house"></i></Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/cart" className="nav-link cart-nav">
                            <span>{cart.cartItems.length}</span>
                            <i className="bi bi-cart"></i>
                        </Link>
                    </li>                
                    <li className="nav-item">
                        <Link to="/no-page" className="nav-link"><i className="bi bi-sign-stop"></i></Link>
                    </li>                     
                </ul>
                <form className="d-flex" role="search">
                    <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                    <button className="btn btn-outline-light" type="button">Search</button>
                </form>             
                <span className="nav-item">
                    <Link to="/auth" className="nav-link"><i className="bi bi-person-square"></i></Link>
                </span>  

            </div>
        </div>
    </nav>

    <main>
        <Outlet />
    </main>    
    
    <footer className='bg-dark text-light p-3 text-center'>
        &copy; darknet, 2026 | <Link to="/privacy" className="text-light ms-2">Privacy</Link>
    </footer>
    </>;
}