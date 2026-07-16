import { useContext, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './ui/Layout.css';
import AppContext from '../../features/_context/AppContext';
import { clearRememberedUser } from '../../entities/user/lib/UserLib';

export default function Layout() {
    const {cart, user, setUser, isLoading} = useContext(AppContext);

    const logoutClick = () => {
        clearRememberedUser();
        setUser(undefined);
    }

    useEffect(() => {
        document.body.style.overflow = isLoading ? "hidden" : "auto";
    }, [isLoading]);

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
                    <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" style={{ borderRadius: 0 }}/>
                    <button className="btn btn-outline-light" type="button" style={{ borderRadius: 0 }}>Search</button>
                </form>             
                <div className="d-flex align-items-center">
                    <span className="nav-item">
                        <Link to="/auth" className="nav-link" title={user ? "Кабінет користувача" : "Вхід до сайту"}>
                            <i className="bi bi-person-square fs-5"></i>
                        </Link>
                    </span>
                    {user && <span className="nav-item ms-2" role='button' style={{ color: '#aaa', cursor: 'pointer' }} onClick={logoutClick}>
                        <i className="bi bi-box-arrow-right fs-4"></i>
                    </span>}
                </div>  

            </div>
        </div>
    </nav>

    <main style={{ position: 'relative' }}>
        <Outlet />
        {isLoading && <div className='preloader'><img src="/img/loading.gif" alt="loading" /></div>}
    </main>    
    
    <footer className='bg-dark text-light p-3 text-center'>
        &copy; darknet, 2026 | <Link to="/privacy" className="text-light ms-2">Privacy</Link>
    </footer>
    </>;
}