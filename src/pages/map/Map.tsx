import { useState } from 'react'
import map from '/public/map.jpeg'
import pin from '/public/pin_ubicacion.png'
import { Link } from 'react-router-dom';

interface Ubicacion {
  name: string;
  top: string;
  left: string;
  image: string;
}

const ubicaciones: Ubicacion[] = [
  { name: 'Montaña Escarchada', top: '27%', left: '22%', image: '/public/ubicaciones/montaña_escarchada.jpg' },
  { name: 'Valle rocozo', top: '60%', left: '55%', image: '/public/ubicaciones/valle_rocozo.jpg'},
  { name: 'Costas Turbulentas', top: '75%', left: '30%', image: '/public/ubicaciones/costas_turbulentas.jpg' },
  { name: 'Bosque Tupido', top: '10%', left: '70%', image: '/public/ubicaciones/bosque_tupido.jpg' },
  { name: 'Ciudad Plateada', top: '75%', left: '50%', image: 'public/city.jpg'}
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
            <Link key= {ubicacion.name} to={`/map/${ubicacion.name}`}>
              <div
                className="flex w-[40px] h-[47px] bg-transparent border-none outline-none shadow-2xl hover:cursor-pointer hover:scale-125 hover:duration-150"
                style={{ top: ubicacion.top, left: ubicacion.left, cursor: 'pointer', position: 'absolute' }}
                onMouseEnter={() => handleMouseEnter(ubicacion)}
                onMouseLeave={handleMouseLeave}
              >
                <img src={pin} className="w-full h-full" />
              </div>
            </Link>
      ))}
      {tooltipInfo && (
        <div
          className="absolute	bg-stone-600 rounded-md w-60 h-40 shadow-2xl border-solid"
          style={{ top: tooltipInfo.top, left: `calc(${tooltipInfo.left} + 60px)` }}
        >
          <h3 className="text-lg font-bold text-stone-300 flex justify-center">{tooltipInfo.name}</h3>

          <img src={tooltipInfo.image} className="object-cover rounded-md" />
        </div>
      )}    
      </div>
    )
}