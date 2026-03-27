import {useState} from 'react'
import {getTeam} from './api.js'



function Dashboard ({user}) {
    const [team, setTeam] = useState("")

    async function handleFavTeam (e){
    
    e.preventDefault()
    try{
        const data = await getTeam()
        setTeam(data)
    } catch (err){
        console.error(err)
        throw err
    }
}

    return (
        <>
            <h1>Welcome {user}</h1>
            <button onClick={handleFavTeam}>Click to see your favorite team</button>
            {team && <p>Your favorite team: {team}</p>}
        </>
    );

}

export default Dashboard