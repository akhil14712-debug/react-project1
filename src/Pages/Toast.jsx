import React from 'react'
import ReactDOM from 'react-dom'
const Toast = (props) => {
  return ReactDOM.createPortal (<div
style={{position:"fixed",
        right:"20px",
        top:"80px",
        backgroundColor:"#28a745",
        color:"black",
        padding:"20px",
        borderRadius:"10px"
    }}
  >
    <h2>{props.abc}</h2>
  </div>,document.getElementById("portal"))
}

export default Toast