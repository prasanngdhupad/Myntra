import Header from "./components/Header"
import Footer from "./components/Footer"
import { Outlet } from "react-router-dom"
function App() {

  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <Outlet/>
      <Footer className="fixed bottom-0 left-0 right-0 z-50"/>
    </div>
  )
}

export default App
