import React, {useState, useContext} from 'react'
import UserContext from '../context/UserContext'

function LogIn() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const {setUser} = useContext(UserContext)

    const handleSubmit = (e)=>{
      e.preventDefault()
      setUser({username, password})
      
    }
  return (
    <div className=' m-2 p-2 border bg-amber-600 inline-block rounded '>
        <h2 className='text-white text-2xl m-2 '>Login</h2>
        <input
         className='m-4 p-2 rounded bg-black text-white focus:text-amber-50 '
         type='text'
        value={username}
        onChange={(e) => setUsername(e.target.value) }
        placeholder='username'  />
        {" "}
        <input
          className='m-4 p-2 rounded bg-black text-white focus:text-amber-50 '
         type='text' 
        value={password}
        onChange={(e) => setPassword(e.target.value) }
        placeholder='password'  />
        <button className='m-4 p-2 rounded bg-black text-white focus:text-amber-50  ' onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default LogIn
