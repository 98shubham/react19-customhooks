
import useToggle  from './useToggle'

function App() {
  const [value,toggleval]=useToggle(true)
  const [data,setdata]=useToggle(true)
  const [bhai,bhaibol]=useToggle(true)
  console.log("val---",value)
  return (
    <>
    {value?<h1>Hello World</h1>:null}
      {data?<h1>Second Heading</h1>:null}
       {bhai?<h1>Third Heading</h1>:null}

    <button onClick={toggleval}>toggle heading</button>
    <button onClick={()=>toggleval(false)}> Hide toggle heading</button>
    <button onClick={()=>toggleval(true)}>Show toggle heading</button>
      {/* <h1>Hello World</h1> */}

      

      <hr/>

     {/* <h1> second heading</h1> */}
      <button onClick={setdata}>toggle heading</button>
    <button onClick={()=>setdata(false)}> Hide toggle heading</button>
    <button onClick={()=>setdata(true)}>Show toggle heading</button>
    
    <hr/>
    <button onClick={bhaibol}>haa bata bhai</button>
   
    <button onClick={()=>bhaibol(false)}> Hide toggle heading</button>
    <button onClick={()=>bhaibol(true)}>Show toggle heading</button>

    </>
  )
}

export default App
