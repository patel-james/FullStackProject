const URL = "http://localhost:8000/api"

export const handleSignUp = async(name, email , password, favTeam) => {
    try{
        const response = await fetch(`${URL}/auth/signup`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json',},
            body: JSON.stringify({
                name,
                email,
                password,
                favorite_team: favTeam
            })
        })
        const data = response.json()
        return data

    } catch (err){
        console.error(err)
        return res.status(500).json("Couldn't make a request")
    }
}