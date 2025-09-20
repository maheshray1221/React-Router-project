import { use } from "react"
import { useParams } from "react-router-dom"
function User(){
    let {id} = useParams();
    return(
        <>
        <h1 className='bg-amber-400 text-amber-700'>user :{id} </h1> 
        </>
    )
}
export default User