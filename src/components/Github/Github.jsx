import { useLoaderData } from "react-router-dom"
function Github(){
  const data = useLoaderData()
  console.log(data)
    return(
        <div className='bg-gray-700 text-3xl p-4
         text-center text-white'>Github profile :{data.followers}
         <img src={data.avatar_url} alt="github img" width={300}/></div>
    )
}
export default Github

export const githubInfoLoder = async ()=>{
    let response = await fetch('https://api.github.com/users/maheshray1221')
    return response.json()
}