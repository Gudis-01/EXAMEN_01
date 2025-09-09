import { useState } from "react"




function a() {

    function a({avisaCambio, index}) {
    
        const stars =[1,2,3,4,5];
        const [rating, setRating] = useState(0);//guardar y función que guarda valores
    
        const califica = (star) =>{
    
            setRating(star)
            avisaCambio(index,star)
        }

    
  return (
    <div>estrella

        <div>

        <span className={star<=rating?"active" : "inactive"} key = {i}><a onClick={()=>califica(star)}>{'\u2605'}</a></span>
        
        </div>
    </div>
  )
}

}
export default a
