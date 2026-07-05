import { useState } from "react";
import "./ui/Counter.css";
import RoundButton from "../../features/round-button/RoundButton";
import Checkbox from "../../features/checkbox/Checkbox";

export default function Counter({
        initialQuantity, 
        onChange
    }:{
        initialQuantity?:number, 
        onChange?:(quantity:number) => void
    }
) {
    const [count, setCount] = useState<number>(initialQuantity ?? 0);

    return <div style={{ display: 'inline-block', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <RoundButton label="-" action={() => { 
                setCount(count - 1); 
                if(onChange) onChange(count - 1);
            }}/>
            <span className="app-cnt">{count}</span>
            <RoundButton label="+" action={() => {
                setCount(count + 1);
                if(onChange) onChange(count + 1);
            }}/>
        </div>
        <Checkbox label="не телефонувати" />
    </div>;
}