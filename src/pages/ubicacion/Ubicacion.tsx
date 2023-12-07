import { useParams } from 'react-router-dom';

export const Ubicacion = () => {
  let { name } = useParams()

  return (
    <div>
      <h2>Ubicación {name}</h2>
    </div>
  );
};

export default Ubicacion;