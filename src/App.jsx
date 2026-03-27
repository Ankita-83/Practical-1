

// import React from 'react'
// import useCounter from '../../../counterproject/src/hooks/useCounter'   

// function App()
// {
// return 
// {
//     <div>
//         <h1>Counter</h1>
//         <Counter>
//     </div>
// }

// }

// export default App
import React, { useEffect, useState } from 'react'



const[data,setdata] =useState()
const[loading ,setLoading]=useState(false);
const[console,setError]=useState(false);

function App() {


    useEffect(() => {

fetch(`https://api.github.com/users/${username}`)
.then(response => response.json())
.then(data =>{
    setdata(data);
    setLoading(false)
}).catch(err =>{

    setError(err.message);
    setLoading(false);
})


    },[])

  

  return (
    <div>App</div>
    )
}

export default App