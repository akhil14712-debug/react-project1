import React,{useState} from 'react'
import Toast from '../Pages/Toast';

const Component1 = () => {
    const [count,setCount] = useState(0);
    const [cartcount,setCartcount] = useState(count);
    const [show,setShow] = useState("");

    
    function increment(){
        setCount(count+1)
    }
    function decement(){
        if(count > 0){
            setCount(count-1)
        }
    }
  return (
    <>
    <div className="notify">{cartcount}</div>
    <div className="box">
        <div className="container1">
            
            <img id="phone-img" height={"400px"}src="https://i.pinimg.com/736x/13/dc/f5/13dcf5364ce2ade3f8ef986a41627b88.jpg"></img>
            <div className='head'>
                <p><b>Name  : </b>Samsung Galaxy S25 Ultra</p>
            <p><b>Price : </b><strike>1,24,000</strike> 1,00,000</p>
            </div>
            
            <div className="btn">
                <button className="decre" onClick={decement}>-</button>
                <div className="count"><p>{count}</p></div>
                <button className="incre" onClick={increment}>+</button>
                
            </div>
            
        </div>
        <div className="container2">
            <div id="nameprice">
                <p><b>Name  :</b>Samsung Galaxy S25 Ultra</p>
                <p><b>Price :</b>1,00,000</p>
            </div>
            <h3><b>Specifications:</b></h3>
            <ul id="list">
                <li>12GB RAM | 5122 GB ROM</li>
                <li>17.53 cm(6.9 inch)  quad HD+ Display |</li>
                <li>5000 mAh Battery</li>
                <li>8 Elite Snapdragon</li>

                <div className="price">
                    <p><b>Quantity   :</b>{count} x 1,00,000</p>
                    <p><b>Total Price:</b>{count*100000}</p>
                </div>
                <div className="shop">
                    <button id="buy-btn">Buy Now</button>
                    
                    <button id="buy-btn" onClick={
                        ()=>{
                            setCartcount(count);
                            setShow("Item added successfully🛒")
                            setTimeout(()=>{
                            setShow("")
                            },5000)
                            
                        }

                    }>Add to Cart</button>
                    {show && <Toast abc={show}/>}
                   
                </div>
            </ul>
        </div>
    </div>
    
    </>
  )
}

export default Component1