import React from 'react'
import map from '/public/map.jpeg'
import pin from '/public/pin_ubicacion.png'
import { Link } from 'react-router-dom';


const ubicaciones = [
  { name: 'Hielo', top: '27%', left: '22%' },
  { name: 'Ciudad', top: '75%', left: '50%' },
  { name: 'Tierra', top: '60%', left: '55%' },
  { name: 'Agua', top: '75%', left: '30%' },
  { name: 'Bosque', top: '10%', left: '70%' },
];


export const Map = () => {
    return (
      <div
        className="relative flex flex-col items-center justify-center"
        style={{ height: '80vh', backgroundImage: `url(${map})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
          {ubicaciones.map((ubicacion) => (
            <Link key= {ubicacion.name} to={`/map/${ubicacion.name}`}>
              <div
                className="flex w-[40px] h-[47px] bg-transparent border-none outline-none shadow-2xl hover:cursor-pointer hover:shadow-lg hover:scale-125 hover:duration-150"
                style={{ top: ubicacion.top, left: ubicacion.left, cursor: 'pointer', position: 'absolute' }}
              >
                <img src={pin} className="w-full h-full" />
              </div>
            </Link>
      ))}     
      </div>
    )
}