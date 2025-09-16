import React,{ useEffect, useState } from 'react';


function Relogio(){
  //create a state called 'hora' that will be initialized with the Date() function
  const [hora, setHora] = useState(new Date());

  //useEffect executed without dependencies ([] empty)
  useEffect(() => {
    // starts the 'Relogio'
    const idItervalo = setInterval(() => {
      // every 1 second (1000 ms) it will update the 'hora' state with the current time
      console.log("Atualizando o relógio");
      setHora(new Date());
    }, 1000);

    // return on useEffect to clean up the interval when the component is unmounted
    // this prevents memory leaks
    return () => {
      clearInterval(idItervalo);
    }
}, []);
  //
  return(
    <div>
      <h2>Relógio</h2>
      <p>A Hora atual é: {hora.toLocaleTimeString()}</p>
    </div>
  );
}
export default Relogio;