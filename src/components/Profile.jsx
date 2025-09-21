import React from 'react'
import { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
  const {user} = useContext(UserContext)
  if(!user) return <h2>Please log in</h2>

  return <div className='m-2 p-2 border bg-amber-600 inline-block rounded '>Welcome {user.username}</div>
 
}

export default Profile
