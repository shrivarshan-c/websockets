import { useEffect, useState } from 'react'

function App() {

    const [socket,setSocket]= useState<null |WebSocket>(null);
    const [message,setMessage]= useState<string[]>([]);
    const [latest,setLatest]= useState<string>("");

  useEffect(()=>{
 const socket = new WebSocket("ws://localhost:3000");
socket.onopen=()=>{
    console.log("connected")
    setSocket(socket);

}

socket.onmessage=(data)=>{
    setMessage(m => [...m, data.data as string]);

}

return()=>{
    socket.close()
}
  },[])

  if(!socket)
  {
    return<>
    .....Loading
    </>
  }

  return (
<>
<div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh"}}>

<div>
  {message.map((msg, i) => (
    <div key={i}>{msg}</div>
  ))}
</div>
<input onChange={(e)=>{
setLatest(e.target.value);
}}></input>
<button onClick={()=>{
socket.send(latest);
}}>Send message</button>
</div>


</>
  )
}

export default App
