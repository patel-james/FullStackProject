import {useState} from 'react'
import { handleSignUp } from './api'

export default function Signup({change}) {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [favorite_team, setFavTeam] = useState("")
    const [message, setMessage] = useState("")

    async function handleSubmit(e){
        e.preventDefault()
        try{
            const res = await handleSignUp(name, email, password, favorite_team)
            setName("")
            setEmail("")
            setPassword("")
            setFavTeam("")
            setMessage(res.msg)
        }
        catch (err){
            console.error(err)
            throw err
        }
    }
    return (
        <>
            <h1>Sign up</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Enter your name: </label>
                <input type="text" 
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />

                <br />

                <label htmlFor="email">Enter your email: </label>
                <input type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />

                <br />

                <label htmlFor="password">Enter your password: </label>
                <input type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />

                <br />

                <label htmlFor="team">Enter your Favorite Sports Team: </label>
                <input type="text" 
                id="team"
                value={favorite_team}
                onChange={(e) => setFavTeam(e.target.value)}
                />

                <br />
                <button type="submit">Sign up</button>
                <br />
                <br />
            </form>

            {message && (<p>{message}</p>)}

            <button onClick = {change}>Already have an account? Log in</button>
        </>
        
    )
}