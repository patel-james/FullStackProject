import {useState} from 'react'
import Signup from './Signup'
import Login from './Login'

export default function App(){

  const [currentPage, setCurrentPage] = useState("signup") 

  function changeToSignup(){
    setCurrentPage("signup")
  }

  function changeToLogin() {
    setCurrentPage("login")
  }

  return (
    <>
      {currentPage === "signup" ? (<Signup change={changeToLogin}/>) : (<Login change={changeToSignup}/>)}
    </>
  )
}