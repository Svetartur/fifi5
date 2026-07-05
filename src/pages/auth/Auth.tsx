import { useEffect, useState } from 'react';
import './ui/Auth.css';

export default function Auth() {
    const [pageMode, setPageMode] = useState<string>("signIn");

    let headerText = "Форма входу";
    if (pageMode === "signUp") headerText = "Реєстрація";
    if (pageMode === "forgotPassword") headerText = "Відновлення паролю";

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

    useEffect(() => {
        setFormValid(
            login.length > 2 &&
            password.length > 2
        );
    }, [login, password]);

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
        
        <button className={`btn w-100 ${isFormValid ? 'btn-dark' : 'btn-secondary'}`} style={{ borderRadius: 0 }}>Вхід</button>
        <div className="text-center mt-3">
            <button type="button" className="btn btn-link text-dark btn-sm text-decoration-none" onClick={onForgotPassword}>Забули пароль?</button>
        </div>
    </div>;
}

function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
        setIsValid(name.length > 2 && email.length > 3 && password.length > 4);
    }, [name, email, password]);

    return <div className='auth-form-content mx-3 my-4'>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-person"></i></span>
            <input className="form-control"
                type='text' placeholder="Ім'я" 
                value={name} onChange={e => setName(e.target.value)}
                style={{ borderRadius: 0 }} />
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-envelope"></i></span>
            <input className="form-control"
                type='email' placeholder='Пошта' 
                value={email} onChange={e => setEmail(e.target.value)}
                style={{ borderRadius: 0 }} />
        </div>
        <div className="input-group mb-3">
            <span className="input-group-text" style={{ borderRadius: 0 }}><i className="bi bi-key"></i></span>
            <input className="form-control"
                type='password' placeholder='Пароль'
                value={password} onChange={e => setPassword(e.target.value)}
                style={{ borderRadius: 0 }} />
        </div>
        <button className={`btn w-100 ${isValid ? 'btn-dark' : 'btn-secondary'}`} style={{ borderRadius: 0 }} disabled={!isValid}>
            Зареєструватися
        </button>
    </div>;
}

function ForgotPassword({ onBack }: { onBack: () => void }) {
    const [email, setEmail] = useState<string>("");
    const [birthDate, setBirthDate] = useState<string>("");
    const [isFormValid, setFormValid] = useState<boolean>(false);

    useEffect(() => {
        setFormValid(email.trim().length > 3 && birthDate.trim().length > 0);
    }, [email, birthDate]);

    const handleRestore = () => {
        alert(`Запит на відновлення паролю для ${email} надіслано!`);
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