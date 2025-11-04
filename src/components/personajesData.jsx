import rose from '../assets/icon/rose-svgrepo-com.svg';
import fox from '../assets/icon/fox-svgrepo-com.svg';
import snake from '../assets/icon/snake-svgrepo-com.svg';
import prince from '../assets/images/prince-icon.svg';
import airplane from '../assets/icon/airplane-svgrepo-com.svg';

const personajes = [
	{
		id: 1,
		name: 'El principito',
		image: prince,
		frase:
			'"Si vienes, por ejemplo, a las cuatro de la tarde, comenzaré a ser feliz desde las tres."',
	},
	{
		id: 2,
		name: 'El Aviador',
		image: airplane,
		frase:
			'"Es una locura odiar a todas las rosas solo porque una te pinchó. Renunciar a todos tus sueños solo porque uno de ellos no se cumplió."',
	},
	{
		id: 3,
		name: 'La Rosa',
		image: rose,
		frase:
			'"Fue el tiempo que dedicaste a tu rosa lo que la hizo tan importante."',
	},
	{
		id: 4,
		name: 'El Zorro',
		image: fox,
		frase: '"Eres responsable, para siempre, de lo que has domesticado."',
	},
	{
		id: 5,
		name: 'La Serpiente',
		image: snake,
		frase:
			'"Lo bello del desierto es que esconde un pozo en cualquier parte..."',
	},
];

export default personajes;
