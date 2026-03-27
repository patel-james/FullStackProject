const URL = "http://localhost:8000/api"

export const handleSignUp = async(name, email , password, favTeam) => {
    try{
        const response = await fetch(`${URL}/auth/signup`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                name,
                email,
                password,
                favorite_team: favTeam
            })
        })
        const data = await response.json()
        return data

    } catch (err){
        console.error(err)
        throw err
    }
}

export const login = async (email, password) => {
    try{
        const response = await fetch (`${URL}/auth/login`, {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                email,
                password
            })
        })
        const data = await response.json()
        return data
    }
    catch (err){
        console.error(err)
        throw err
    }
}

export const getTeam = async () => {
    const token = localStorage.getItem("token")
    try{
        const res = await fetch(`${URL}/myteam`, {
            method: "GET",
            headers: {"Authorization": `Bearer ${token}`},
        })
        const data = await res.json()
        return data.favorite_team
    }
    catch (err){
        console.error(err)
        throw err
    }
}