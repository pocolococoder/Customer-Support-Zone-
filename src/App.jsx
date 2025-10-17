import React, { Suspense } from 'react'
import Navbar from './components/Navbar'
import TicketSysten from './components/TicketSysten'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify'
import Loader from './components/Loader'

const ticketData = async () => {
  const res = await fetch('/ticketData.json')
  return res.json()
}

const tiketDataPromise = ticketData()

const App = () => {
  return (
    <>
    <ToastContainer /> 
      <Navbar />
      <Suspense fallback={<Loader />}>
      <TicketSysten tiketDataPromise={tiketDataPromise} />
      </Suspense>
      <Footer />
    </>
  )
}

export default App
