import React from 'react'

const Hero = (props) => {
  return (
    <div className='bg-amber-500 p-4 text-white'>
      Hero Content {props.data}
    </div>
  )
}

export default Hero
