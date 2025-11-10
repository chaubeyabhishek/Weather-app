import React, { useState } from "react"
import './background.css';




const Background = () => {

    const[color , setColor] = useState('');

    function clickHandler() {
    setColor("linear-gradient(135deg, #ff0000, #ff4b2b, #ff416c)");
    document.body.style.background = "linear-gradient(135deg, #ff0000, #ff4b2b, #ff416c)";
    }

    function clickHandlerBlue(){
        setColor("linear-gradient(135deg, #0f2027, #203a43, #2c5364)");
        document.body.style.background = "linear-gradient(135deg, #0f2027, #203a43, #2c5364)";
    }

    function clickHandlerPink() {
    setColor("linear-gradient(135deg, #ff9a9e, #fad0c4)");
    document.body.style.background = "linear-gradient(135deg, #ff9a9e, #fad0c4)";
  }

   function clickHandlerYellow() {
    setColor("linear-gradient(135deg, #f7971e, #ffd200)");
    document.body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
  }

  function clickHandlerPurple() {
    setColor("linear-gradient(135deg, #a18cd1, #fbc2eb)");
    document.body.style.background = "linear-gradient(135deg, #a18cd1, #fbc2eb)";
  }


    return(

        <div className="main-cont">

            <div className="cont">

                


                <button className="RED" onClick={clickHandler}>Red</button>
                <button className="blue" onClick={clickHandlerBlue}>Blue</button>
                <button className="pink" onClick={clickHandlerPink}>Pink</button>
                <button className="yellow" onClick={clickHandlerYellow}>Yellow</button>
                <button className="purple" onClick={clickHandlerPurple}>purple</button>

            </div>

            
        </div>

    )

}

export default Background;