
import { useState } from "react"
const useToggle=(defaultval)=>{
const [value,setvalue]=useState(defaultval)
function toggleval(val){
if(typeof val!="boolean"){
    setvalue(!value)
}
else{
    setvalue(val)
}
}
return [value,toggleval]
}
export default useToggle