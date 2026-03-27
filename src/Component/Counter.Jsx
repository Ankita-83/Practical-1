import UseCounter from "UseCounter"

export default function Counter(){
const{count ,increament,decreament ,reset}= UseCounter(0);
return{

<>
<p> Count :{count}</p>
<button Onclick ={increament} > + </button>
</>

}

}
