import { useState } from "react";
import './Hex2rgb.css';

const conversionHexToRgb = (hex: string): string => {
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgb(${r}, ${g}, ${b})`;
};

const Converter: React.FC = () => {
    const [colorInHex, setColorInHex] = useState<string>('');
    const [colorInRgb, setColorInRgb] = useState<string>('');
    const [outputError, setError] = useState<boolean>(false);
	
    const handleColorHex = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        setColorInHex(input);

        if (input.length >= 7) {
            if (input[0] !== '#') {
                setError(true);
                return;
            }

            const hexColor = input.substring(1);
            const isColorHex = /^[0-9A-Fa-f]{6}$/.test(hexColor);

            if (isColorHex) {
                setError(false);
                setColorInRgb(conversionHexToRgb(hexColor));
        
            } else {
                setError(true);
                setColorInRgb('');
            }
        }
    };

    return (
    <div
      className="color-container"
      style={{
        backgroundColor: outputError ? 'red' : colorInRgb,
      }}>
        <input className="hex-container" type="text" value={colorInHex} onChange={handleColorHex} />
        <div className="rgb-container">
            <span>
                {outputError ? ("Ошибка!") : (colorInRgb)}
            </span>
        </div>
    </div>
    );
};

export default Converter;