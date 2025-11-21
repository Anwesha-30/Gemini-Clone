/*import React from 'react'
import './Main.css'
import {assets} from '../../assets/assets.js'

const Main = () => {
    const { 
        onSent,
        recentPrompt,
        showResult,
        loading,
        resultDatta,
       
        resultData,
      
        setInput,
        input} = useContext(Context)
  return (
    <div className="main">
        <div className="nav">
            <p>Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">
            <div className="greet">
                <p><span>Hello,Dev.</span></p>
                <p>How can I help you today?</p>

            </div>
            <div className="cards">
                <div className="card">
                    <p>Suggest beautiful places to see on the upcomming road trip</p>
                    <img src={assets.compass_icon} alt="" />
                </div>
                
                <div className="card">
                    <p>Briefly summarize this concept: urban planning</p>
                    <img src={assets.message_icon} alt="" />
                </div>

                <div className="card">
                    <p>Brainstorm team bonding activities for our work retreat</p>
                    <img src={assets.code_icon} alt="" />
                    </div>


                     <div className="card">
                    <p>Improve the readibility of the following code</p>
                    <img src={assets.compass_icon} alt="" />
                    </div>
        </div>
        <div className="main-bottom">
            <div className="search-box">
                <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Enter a prompt here'/>
                <div>
                    <img src={assets.gallery_icon} alt="" />
                    <img src={assets.mic_icon} alt="" />
                    <img onClick={()=>onSent()}src={assets.send_icon} alt="" />

                </div>
            </div>
            <p className="bottom-info">
                Gemini may display inaccurate info, including about people, so double-check its responses.
            </p>
       </div>
      </div>
</div>
  )
}

export default Main*/

import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets.js";
import { Context } from "../../context/context";

const Main = () => {
  const { 
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User Icon" />
      </div>

      <div className="main-container">
        {/* Greeting Section */}
        {!showResult && (
          <>
            <div className="greet">
              <p><span>Hello, Dev.</span></p>
              <p>How can I help you today?</p>
            </div>

            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places to see on the upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>

              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.message_icon} alt="" />
              </div>

              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.code_icon} alt="" />
              </div>

              <div className="card">
                <p>Improve the readability of the following code</p>
                <img src={assets.compass_icon} alt="" />
              </div>
            </div>
          </>
        )}

        {/* Result Section */}
        {showResult && (
          <div className="result-section">
            {loading ? (
              <p>Loading response...</p>
            ) : (
              <>
                <h3>Prompt:</h3>
                <p>{recentPrompt}</p>
                <h3>Response:</h3>
                <p>{resultData}</p>
              </>
            )}
          </div>
        )}

        {/* Input Area */}
        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
            />
            <div>
              <img src={assets.gallery_icon} alt="Gallery" />
              <img src={assets.mic_icon} alt="Mic" />
              <img
                onClick={() => onSent()}
                src={assets.send_icon}
                alt="Send"
                className="send-btn"
              />
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;

