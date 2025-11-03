import React from 'react'

const Header = (props) => {
  return (
    <div className='w-[100rem] h-[10rem] bg-amber-200'>
      Header Content {props.data}
    </div>
  )
}

export default Header
