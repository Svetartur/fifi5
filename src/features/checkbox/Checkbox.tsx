import { useState } from 'react';

interface CheckboxProps {
    label: string;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
}

export default function Checkbox({ label, checked = false, onChange }: CheckboxProps) {
    const [isChecked, setIsChecked] = useState(checked);

    const handleToggle = () => {
        const newValue = !isChecked;
        setIsChecked(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
            <input 
                type="checkbox" 
                checked={isChecked} 
                onChange={handleToggle}
                style={{ cursor: 'pointer' }}
            />
            <span style={{ fontSize: '13px', color: '#000' }}>{label}</span>
        </div>
    );
}
