import { useEffect, useState, useContext } from 'react';
import './ui/Auth.css';
import Profile from './ui/profile/Profile';
import UserApi from '../../entities/user/api/UserApi';
import { rememberUser } from '../../entities/user/lib/UserLib';
import AppContext from '../../features/_context/AppContext';

export default function Auth() {
    const { user } = useContext(AppContext);
    const [pageMode, setPageMode] = useState<string>("signIn");

    let headerText = "Форма входу";
    if (pageMode === "signUp") headerText = "Реєстрація";
    if (pageMode === "forgotPassword") headerText = "Відновлення паролю";

    if (user) {
        return <Profile />;
    }

    return <div className='auth-container'>
        <div className='auth-form' style={{ borderRadius: 0, borderColor: '#333' }}>
            <h2 className='auth-header'>
                {headerText}
            </h2>
            {pageMode !== "forgotPassword" && (
                <div className='d-flex justify-content-between mx-3 gap-3'>
                    <button className={`flex-1 btn ${pageMode == "signIn" ? 'btn-dark' : 'btn-secondary'}`} style={{ borderRadius: 0 }} onClick={() => setPageMode("signIn")}>Вхід</button>
                    <button className={`flex-1 btn ${pageMode == "signUp" ? 'btn-dark' : 'btn-secondary'}`} style={{ borderRadius: 0 }} onClick={() => setPageMode("signUp")}>Реєстрація</button>
                </div>
            )}
            {pageMode == "signIn" && <SignIn onForgotPassword={() => setPageMode("forgotPassword")} />}
            {pageMode == "signUp" && <SignUp />}
            {pageMode == "forgotPassword" && <ForgotPassword onBack={() => setPageMode("signIn")} />}
        </div>
    </div>;
}

function SignIn({ onForgotPassword }: { onForgotPassword: () => void }) {
    const [login, setLogin] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isFormValid, setFormValid] = useState<boolean>(false);
    const { setUser, setLoading, showAlert } = useContext(AppContext);

    useEffect(() => {
        setFormValid(
            login.length > 2 &&
            password.length > 2
        );
    }, [login, password]);

    const signInClick = () => {
        setLoading(true);
        UserApi.authenticate(login, password)
        .then(u => {
            rememberUser(u);
            setUser(u);
        })
        .catch(err => {
            if(err === 401) {
                showAlert({ 
                    title: "Помилка входу", 
                    message: "У вході відмовлено. Перевірте введені дані (user / 123)." 
                });
            }
        })
        .finally(() => {
            setLoading(false);
        });
    };

    return <div className='auth-form-content mx-3 my-4'>
        <div className="input-group mb-3">
            <span className="input-group-text" id="login-addon" style={{ borderRadius: 0 }}><i className="bi bi-person"></i></span>
            <input className="form-control"
                type='text' placeholder='Логін' 
                value={login} onChange={e => setLogin(e.target.value)}
                style={{ borderRadius: 0 }}
                aria-label="Username" aria-describedby="login-addon" />
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" id="password-addon" style={{ borderRadius: 0 }}><i className="bi bi-key"></i></span>
            <input className="form-control"
                type='password' placeholder='Пароль'
                value={password} onChange={e => setPassword(e.target.value)}
                style={{ borderRadius: 0 }}
                aria-label="Password" aria-describedby="password-addon" />
        </div>
        
        <button 
            className={`btn w-100 ${isFormValid ? 'btn-dark' : 'btn-secondary'}`} 
            style={{ borderRadius: 0 }}
            onClick={isFormValid ? signInClick : undefined}
            disabled={!isFormValid}
        >
            Вхід
        </button>
        <div className="text-center mt-3">
            <button type="button" className="btn btn-link text-dark btn-sm text-decoration-none" onClick={onForgotPassword}>Забули пароль?</button>
        </div>
    </div>;
}

function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { showAlert } = useContext(AppContext);

    function isEmailValid(email: string): boolean {
        return /\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(email);
    }

    const valids = {
        name: name.length > 2,
        email: isEmailValid(email),
        password: password.length > 4
    };

    const isFormValid: boolean = valids.name && valids.email && valids.password;

    const handleSignUp = () => {
        showAlert({
            title: "Реєстрація успішна",
            message: `Користувач ${name} успішно зареєстрований!`
        });
    };

    return <div className='auth-form-content mx-3 my-4'>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-person"></i></span>
            <input className={"form-control " + (name.length == 0 ? "" : valids.name ? "is-valid" : "is-invalid")}
                type='text' placeholder="Ім'я" 
                value={name} onChange={e => setName(e.target.value)}
                style={{ borderRadius: 0 }} />
            <div className="invalid-feedback">
                Ім'я повинно містити не менше 3 символів
            </div>
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-envelope"></i></span>
            <input className={"form-control " + (email.length == 0 ? "" : valids.email ? "is-valid" : "is-invalid")}
                type='email' placeholder='Пошта' 
                value={email} onChange={e => setEmail(e.target.value)}
                style={{ borderRadius: 0 }} />
            <div className="invalid-feedback">
                Адреса е-пошти повинна містити символи '@' та '.'
            </div>
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-key"></i></span>
            <input className={"form-control " + (password.length == 0 ? "" : valids.password ? "is-valid" : "is-invalid")}
                type='password' placeholder='Пароль'
                value={password} onChange={e => setPassword(e.target.value)}
                style={{ borderRadius: 0 }} />
            <div className="invalid-feedback">
                Пароль повинен містити не менше 5 символів
            </div>
        </div>
        <button 
            className={`btn w-100 ${isFormValid ? 'btn-dark' : 'btn-secondary'}`} 
            style={{ borderRadius: 0 }} 
            disabled={!isFormValid}
            onClick={handleSignUp}
        >
            Зареєструватися
        </button>
    </div>;
}

function ForgotPassword({ onBack }: { onBack: () => void }) {
    const [email, setEmail] = useState<string>("");
    const [birthDate, setBirthDate] = useState<string>("");
    const [isFormValid, setFormValid] = useState<boolean>(false);
    const { showAlert } = useContext(AppContext);

    useEffect(() => {
        setFormValid(email.trim().length > 3 && birthDate.trim().length > 0);
    }, [email, birthDate]);

    const handleRestore = () => {
        showAlert({
            title: "Відновлення паролю",
            message: `Запит на відновлення паролю для ${email} надіслано!`
        });
        onBack();
    };

    return <div className='auth-form-content mx-3 my-4'>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-envelope"></i></span>
            <input className="form-control"
                type='email' placeholder='Пошта' 
                value={email} onChange={e => setEmail(e.target.value)}
                style={{ borderRadius: 0 }} />
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-calendar"></i></span>
            <input className="form-control"
                type='date' placeholder='Дата народження'
                value={birthDate} onChange={e => setBirthDate(e.target.value)}
                style={{ borderRadius: 0 }} />
        </div>
        
        <button 
            className={`btn w-100 ${isFormValid ? 'btn-dark' : 'btn-secondary'}`} 
            style={{ borderRadius: 0 }}
            disabled={!isFormValid}
            onClick={handleRestore}
        >
            Відновити
        </button>
        <div className="text-center mt-3">
            <button type="button" className="btn btn-link text-dark btn-sm text-decoration-none" onClick={onBack}>Повернутися до входу</button>
        </div>
    </div>;
}