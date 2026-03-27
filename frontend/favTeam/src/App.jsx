import {useState} from 'react'
import Signup from './Signup'
import Login from './Login'
import Dashboard from './Dashboard'

export default function App(){

  const [currentPage, setCurrentPage] = useState("signup") 
  const [user, setUser] = useState(null)

  function changeToSignup(){
    setCurrentPage("signup")
  }

  function changeToLogin() {
    setCurrentPage("login")
  }

  function handleLogin(userName, token) {
    setUser(userName)
    localStorage.setItem("token", token)
    setCurrentPage("dashboard")
  }

  return (
    <>
      {currentPage === "signup" && (<Signup change={changeToLogin}/>)}
      {currentPage === "login" && (<Login change={changeToSignup} onLogin={handleLogin}/>)}
      {currentPage === "dashboard" && (<Dashboard user={user}/>)}
    </>
  )
}