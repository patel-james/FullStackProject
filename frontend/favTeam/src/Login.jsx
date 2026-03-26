import {useState} from 'react'

export default function Login ({change}) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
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