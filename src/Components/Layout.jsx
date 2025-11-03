import React from 'react'
import Hero from './Hero'
import About from './About'

const Layout = (props) => {
  return (
    <div className='w-[100rem] h-[10rem] bg-amber-100'>
      <Hero data="HEEERO"/>
      <About data="ABOUUUT"/>
      Layout content {props.data}
    </div>
  )
}

export default Layout
