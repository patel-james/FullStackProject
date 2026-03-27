import {useState} from 'react'
import { login } from './api'

export default function Login ({change, onLogin}) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    

    async function handleSubmit(e) {
        e.preventDefault()
        try{
            const res = await login(email, password)
            onLogin(res.user.name, res.token)
        }
        catch (err){
            console.error(err)
            throw err
        }
    }

    return (
        <>
            <h1>Log in</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email: </label>
                <input type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <br />
                <label htmlFor="password">Password: </label>
                <input type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                <br />
                <button type="submit">Login</button>
                <br />
                <br />
            </form>

            

            <button onClick = {change}>Don't have an account? Sign in</button>
        </>
    )
    
    
}