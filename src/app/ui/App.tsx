import '../../shared/extensions/NumberExtensions';
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from '../../pages/_layout/Layout';
import Home from '../../pages/home/Home';
import Group from '../../pages/group/Group';
import NotFound from '../../pages/not_found/NotFound';
import AppContext from '../../features/_context/AppContext';
import Cart from "../../pages/cart/Cart";
import type ICart from "../../entities/cart/model/ICart";
import CartApi from "../../entities/cart/api/CartApi";
import Auth from '../../pages/auth/Auth';
import Privacy from '../../pages/privacy/Privacy';
import type IUser from '../../entities/user/model/IUser';
import { getRememberedUser } from '../../entities/user/lib/UserLib';
import type IAlertData from '../../features/alert/model/IAlertData';
import Alert from '../../features/alert/Alert';

export default function App() {
    const [cart, setCart] = useState<ICart>({cartItems: [], price: 0});
    const [user, setUser] = useState<IUser|undefined>();
    const [isLoading, setLoading] = useState<boolean>(false);
    const [alertData, setAlertData] = useState<IAlertData|null>(null);

    const updateCart = (cart:ICart):void => {
        CartApi.calculateCart(cart)
        .then(setCart);
    }

    useEffect(() => {
        setUser(getRememberedUser());
    }, []);

    return (
    <AppContext.Provider value={{
        cart, 
        setCart: updateCart,
        user,
        setUser,
        isLoading,
        setLoading,
        showAlert: setAlertData
    }}>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />} >
                    <Route index element={<Home />} />
                    <Route path="auth" element={<Auth />} />
                    <Route path="cart" element={<Cart />} />
                    <Route path="group/:slug" element={<Group />} />
                    <Route path="privacy" element={<Privacy />} />

                    <Route path='*' element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
        {alertData && <Alert data={alertData} />}
    </AppContext.Provider>
    );
}