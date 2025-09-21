
import './App.css'
import LogIn from './components/LogIn.Jsx'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  

  return (
    <UserContextProvider>
      <LogIn />
      <Profile />
    </UserContextProvider>
  )
}

export default App
