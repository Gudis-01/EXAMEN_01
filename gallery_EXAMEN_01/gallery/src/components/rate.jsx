import { useState } from "react"
import a from './estrella';

function Rate({avisaCambio, index}) {

    const stars =[1,2,3,4,5];
    const [rating, setRating] = useState(0);//guardar y función que guarda valores

    const califica = (star) =>{

        setRating(star)
        avisaCambio(index,star)
    }

   return (
     <><div>
         <div className="star">
 
        <A avisaCambio={ordenaImagenes} index={i}/>
         
         </div>
 
       </div>
     </>
   )
 }
 
    

export default Rate
