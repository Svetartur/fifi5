import { useContext, useState } from 'react';
import './Profile.css';
import AppContext from '../../../../features/_context/AppContext';
import { clearRememberedUser } from '../../../../entities/user/lib/UserLib';

export default function Profile() {
    const { user, setUser, showAlert } = useContext(AppContext);
    const [isAgreeDelete, setIsAgreeDelete] = useState(false);

    if (!user) return null;

    const handleLogout = () => {
        clearRememberedUser();
        setUser(undefined);
    };

    const handleDeleteProfile = () => {
        if (!isAgreeDelete) return;
        const confirmDelete = window.confirm("Ви впевнені, що хочете остаточно видалити свій профіль? Цю дію неможливо скасувати.");
        if (confirmDelete) {
            clearRememberedUser();
            setUser(undefined);
            showAlert({
                title: "Профіль видалено",
                message: "Ваш профіль було успішно видалено відповідно до ст. 17 GDPR (право на забуття)."
            });
        }
    };

    return (
        <div className="profile-container my-4 mx-3">
            <h3 className="profile-title mb-4">Кабінет користувача</h3>
            <div className="profile-info-card p-3 mb-4 bg-dark text-light">
                <div className="mb-2"><strong>Логін:</strong> {user.login}</div>
                <div className="mb-2"><strong>Пошта:</strong> {user.email}</div>
                {user.name && <div className="mb-2"><strong>Ім'я:</strong> {user.name}</div>}
            </div>
            
            <div className="d-grid gap-3">
                <button className="btn btn-secondary w-100" style={{ borderRadius: 0 }} onClick={handleLogout}>
                    Вийти з облікового запису
                </button>

                <div className="delete-profile-section p-3 border border-danger mt-4 bg-black text-danger">
                    <h5 className="text-danger mb-3">Видалення профілю (GDPR Art. 17)</h5>
                    <div className="form-check mb-3 text-start">
                        <input 
                            className="form-check-input bg-dark border-secondary" 
                            type="checkbox" 
                            id="gdprAgree" 
                            checked={isAgreeDelete}
                            onChange={e => setIsAgreeDelete(e.target.checked)}
                            style={{ borderRadius: 0 }}
                        />
                        <label className="form-check-label text-light fs-7 ms-2" htmlFor="gdprAgree">
                            Я вимагаю остаточного видалення моїх персональних даних згідно зі ст. 17 GDPR (Право на забуття).
                        </label>
                    </div>
                    <button 
                        className={`btn w-100 ${isAgreeDelete ? 'btn-danger' : 'btn-secondary text-muted'}`}
                        style={{ borderRadius: 0 }}
                        disabled={!isAgreeDelete}
                        onClick={handleDeleteProfile}
                    >
                        Видалити профіль
                    </button>
                </div>
            </div>
        </div>
    );
}
