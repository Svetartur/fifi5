import { useContext } from 'react';
import './ui/Alert.css';
import AppContext from '../_context/AppContext';
import type IAlertData from './model/IAlertData';

export default function Alert({data}:{data:IAlertData}) {
    const {showAlert} = useContext(AppContext);

    return <div className='alert-bg' onClick={() => showAlert(null)}>
        <div className='alert-fg' onClick={e => e.stopPropagation()}>
            <div className='alert-header'>
                {data.title || "Повідомлення"}
            </div>
            <div className='alert-body'>
                {data.message}
            </div>
            <div className='alert-footer'>
                <button className='alert-close-btn' onClick={() => showAlert(null)}>Закрити</button>
            </div>
        </div>
    </div>;
}
