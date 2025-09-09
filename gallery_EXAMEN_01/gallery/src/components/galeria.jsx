import imagen1 from '../assets/IMG_05.JPG';
import imagen2 from '../assets/IMG_06.JPG';
import imagen3 from '../assets/IMG_07.JPG';
import imagen4 from '../assets/IMG_08.JPG';
import Rate from './rate';
import { useState } from 'react';

function Galeria() { 

  const [imagenes, setImages] = useState([
    {id:1, src:imagen1, rate:0},
    {id:2, src:imagen2, rate:0},
    {id:3, src:imagen3, rate:0},
    {id:4, src:imagen4, rate:0},
  ]);

  const ordenaImagenes = (index, rate) =>{
    const imagenesOrdenadas = [...imagenes]
    imagenesOrdenadas[index].rate=rate
    imagenesOrdenadas.sort((a,b)=>b.rate -a.rate)
    setImages(imagenesOrdenadas)

  }

    const calcProm = () => {
      const total = imagenes.reduce((acum, img) => acum + img.rate, 0);
      const promedio = total / imagenes.length;
      alert(`El promedio de rating es: ${promedio.toFixed(2)}`);
    }

  return (
    <><div>
        <div className="galeria">

          {imagenes.map((img, i) => (<div key={img.id}>
            <img  src={img.src} alt="imagen" 
            className="card" id='imagen'/> 
            <Rate avisaCambio={ordenaImagenes} index={i}/>
            </div>
        ))  }
        </div>

        <div className='button'>
          <button onClick={calcProm}> <h3>Calcular el promedio</h3></button>
        </div>
      </div>
    </>
  )
}

export default Galeria