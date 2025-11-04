import React from 'react';
import rosa from '../assets/images/rosa.svg';

const Flor = () => {
	return (
		<div className="h-screen flex relative items-center justify-center px-10 py-32 bg-slate-500">
			<div>
				<h2 className="uppercase leading-[1.2] text-6xl w-5xl font-extrabold text-white">
					<span>
						Todos tenemos una <span className="text-blue-900">rosa </span>
						<br />
					</span>
					<span>que es diferente al resto </span>
					<br />y nos hace sentir
					<span className="text-blue-900"> especial</span>
				</h2>
			</div>
			<div className="flex absolute bottom-0 right-0">
				<img src={rosa} alt="rosa" />
			</div>
		</div>
	);
};

export default Flor;
