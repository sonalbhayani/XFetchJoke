import { useState } from 'react'
import axios from 'axios';


function App() {
  const [joke, setJoke] = useState("No joke yet.");
  const [loader,setLoader]=useState(false);
  const [error,setError]=useState("");
  const handleClick=()=>{
      setLoader(true);
      setError("");
    const url="https://official-joke-api.appspot.com/random_joke";
    axios.get(url).then((result)=>{
       setJoke(
                `${result.data.setup} ${result.data.punchline}`
            )
     
    }).catch(
      (err)=>setError("Could not fetch a joke. Try again.")
    ).finally(()=> setLoader(false))
  }

  return (
   <div className='bg-gray-400 w-full h-[100vh] flex justify-center place-items-center'>
    <div className='bg-white rounded p-10 place-items-center flex flex-col'>
      <h1 className='font-bold text-2xl mb-2'>Random Joke</h1>
      <p><span className='p-4 text-gray-400 my-3'>Click the button to fetch a fresh one.</span></p>
      <button className='bg-blue-500 text-white p-2 rounded items-center 
      m-3 cursor-pointer' disabled={loader} onClick={handleClick}>{loader?"Fetching...":"Fetch joke"}</button>
      <p className='p-4'>{joke}</p>

      {error!="" && 
      (<>
      <p className='text-red-300'>{error}</p>
      <button className='bg-red-400 text-white' onClick={handleClick}>Try again</button>
      </>
    )}
    </div>

   </div>
  )
}

export default App
