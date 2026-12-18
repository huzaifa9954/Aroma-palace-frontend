import React, { useEffect } from 'react'
import { useAuth } from '../stores/UserContex'


const Logout = () => {
    const {logOut}=useAuth()
    useEffect(()=>{
        logOut()
        window.location.href='/login'
    },[logOut])
  return (
    <div>Logout</div>
  )
}

export default Logout