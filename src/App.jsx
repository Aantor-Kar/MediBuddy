import Home from './Home.jsx'
import Chatbot from './Chatbot.jsx'
import Vid from './Vid.jsx'
import { HashRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
      <HashRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/chatbot' element={<Chatbot />} />
          <Route path='/vid' element={<Vid />} />
        </Routes>
      </HashRouter>
  )
}

export default App
