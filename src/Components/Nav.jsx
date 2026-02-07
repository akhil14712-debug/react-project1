import React from 'react'
import  "../Style/global.css"
import Component1 from './component1'

const Nav = () => {
  return (
    <>
    <div className='container'>
        <div className='left'><img height={"50px"}src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Samsung_logo_wordmark.svg/1280px-Samsung_logo_wordmark.svg.png?20240805151810"></img></div>
        <div className='right'>
            <div className="home">Home</div>
            <div className="cart"><img height={"85px"}src="https://i.pinimg.com/736x/30/56/41/3056414bcb8568872bfe38d6f8e43c53.jpg"></img></div>
            <div className="dot-icon"><img height={"60px"} width={"60px"}src="https://i.pinimg.com/736x/bb/c0/be/bbc0be7b2456b7396c55a6e9d652b91a.jpg"></img></div>
        </div>
    </div>
    <div className="notify"></div>
    </>
  )
}

export default Nav