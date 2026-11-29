import { useState } from 'react'

const States = () => {

    type Car = {
        color:string,
        model:string,
        year:number,
    }

    const [car, setCar] = useState<Car>({
        color:"blue",
        model:"BMW",
        year:2000,
    })

    const changeColor= ()=>{
        setCar(prev => (
            {
                ...prev,
                color:"green"
            }
        ))
    }

  return (
    <>
        <div>
            Car model is : {car.model} and color is: {car.color} and year is: {car.year}
        </div>
        <button onClick={changeColor}>change values</button>
    </>
  )
}

export default States