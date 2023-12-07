import { useState } from 'react'
import map from '/public/map.jpeg'
import pin from '/public/pin_ubicacion.png'
import { Link } from 'react-router-dom';

interface Ubicacion {
  name: string;
  top: string;
  left: string;
  image: string;
  description: string;
}

const ubicaciones: Ubicacion[] = [
  { 
    name: 'Montaña Escarchada', 
    top: '27%', 
    left: '22%', 
    image: '/public/ubicaciones/montaña_escarchada.jpg',
    description: 'Zona de peligro, se avistan pokémones de tipo Hielo, Agua y Aire'
  },
  { name: 'Valle rocoso',
    top: '60%',
    left: '55%',
    image: '/public/ubicaciones/valle_rocozo.jpg',
    description: 'En esta zona montañosa se encuentran pokémones de tipo Tierra y Normal'
  },
  { 
    name: 'Costas Turbulentas',
    top: '83%',
    left: '28%',
    image: '/public/ubicaciones/costas_turbulentas.jpg',
    description: 'Sinuosas aguas donde se observan pokémones de tipo Agua y Aire'
  },
  { 
    name: 'Bosque Tupido',
    top: '10%',
    left: '70%',
    image: '/public/ubicaciones/bosque_tupido.jpg',
    description: 'Bosque abundante de flora y fauna. Hay varios pokémones de tipo Planta y Normal'
  },
  { name: 'Ciudad Plateada',
    top: '75%',
    left: '50%',
    image: 'public/city.jpg',
    description: 'Todo puede pasar. ¡Aquí puedes toparte con cualquier tipo de pokémon!'
  },
  {
    name: 'Volcan',
    top: '45%',
    left: '10%',
    image: 'public/ubicaciones/volcan.jpg',
    description: 'Zona muy calurosa. ¡Hábitat natural para pokémones de tipo Fuego, Roca y Dragon!'
  },
  {
    name: 'Arena de combate',
    top: '50%',
    left: '47%',
    image: 'public/ubicaciones/arena.jpg',
    description: 'Zona de combate. ¡Aqui puedes pelear contra pokémones de cualquier tipo!'
  },
  {
    name: 'Cueva tenebrosa',
    top: '10%',
    left: '46%',
    image: 'public/ubicaciones/cueva.jpg',
    description: 'Cueva oscura donde puedes encontrarte pokémones de tipo Fantasma y Siniestro'
  }
];

export const Map = () => {
  const [tooltipInfo, setTooltipInfo] = useState<Ubicacion | null>(null);


    const handleMouseEnter = (ubicacion: Ubicacion) => {
      // Mostrar el tooltip al pasar el cursor
      setTooltipInfo(ubicacion);
    };

    const handleMouseLeave = () => {
      // Ocultar el tooltip al salir del pin
      setTooltipInfo(null);
    };

    return (
      <div
        className="relative flex flex-col items-center justify-center"
        style={{ height: '80vh', backgroundImage: `url(${map})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
          {ubicaciones.map((ubicacion) => (
              <div
                className="flex w-[40px] h-[47px] bg-transparent border-none outline-none shadow-2xl hover:cursor-pointer hover:scale-125 hover:duration-150"
                style={{ top: ubicacion.top, left: ubicacion.left, cursor: 'pointer', position: 'absolute' }}
                onClick={() => handleMouseEnter(ubicacion)}
              >
                <img src={pin} className="w-full h-full" />
              </div>
      ))}
      {tooltipInfo && (
        <div
          className="absolute bg-stone-600 rounded-md w-60 h-40 shadow-2xl border-solid"
          style={{ top: tooltipInfo.top, left: `calc(${tooltipInfo.left} + 60px)` }}
          onMouseLeave={handleMouseLeave}
        >
          <h3 className="text-lg font-bold text-stone-300 flex justify-center">{tooltipInfo.name}</h3>
          <div className='relative'>
            <img src={tooltipInfo.image} className="w-full rounded-md h-auto" />
            <div className="absolute top-1/2 transform -translate-y-1/2 text-white pl-2 pr-2">
              <p className="text-center font-medium" style={{textShadow: '2px 2px 4px black'}}>{tooltipInfo.description}</p>
            </div>
          </div>
          <Link to={`/map/${tooltipInfo.name}`}>
            <div className='w-full bg-white text-center border rounded-md hover:shadow-lg hover:duration-150 hover:bg-[#ebebeb]'>
              <p className='text-lg font-medium'>Viajar</p>
            </div>
          </Link>
        </div>
      )}    
      </div>
    )
}