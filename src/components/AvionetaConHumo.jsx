import React from 'react';
import avionetaImg from '../assets/images/avioneta.svg';

const AvionetaConHumo = ({ ref, style, className }) => {
	return (
		<div className={`${className} flex`} ref={ref} style={style}>
			<img src={avionetaImg} alt="Avioneta" className="w-72 z-50" />
		</div>
	);
};

export default AvionetaConHumo;
