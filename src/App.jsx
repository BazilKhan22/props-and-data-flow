import React from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Layout from './Components/Layout'

const App = () => {
 
  const[data,setData]=React.useState("0")
  


  return (
    <div>
      <Header data="HEADER OF THE WEBSITE"/>
      <Layout data="LAYOUT OF THE WEBSITE"/>
      <Footer data="FOOTER OF THE WEBSITE"/>
    </div>
  )
} 

export default App