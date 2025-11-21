/*import {createContext} from "react"
export const Context = createContext();
const ContextProvider = (props)=>{
   
        // await runChat(prompt)
        const [input,setInput]= useState(" ");
        const [recentPrompt,setRecentPrompt]=useState(" ");
        const [prevPrompts,setPrevPrompts]=useState([]);
        const[showResult,setShowResult]=useState(false);
        const [loading,setLoading]=useState(false);
        const[resultData,setResultData]=useState("");
       
        
    
    const onSent = async(prompt)=>{
        setResultData("")
        setLoading(true)
        setShowResult(true)
        const response=await runChat(input)
    }
    const contextValue = {
        prevPrompts,
        setprevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultDatta,
        loading,
        resultData,
        input,
        setInput,

    }
    
    return (
        <Context.Provider value = {contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export default ContextProvider
*/

import { createContext, useState } from "react";
import { runChat } from "../config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [resultData, setResultData] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // ✅ Function that uses Gemini API directly
  const onSent = async (promptText) => {
    try {
      setShowResult(true);
      setLoading(true);
      setResultData(""); // clear old result
      
      // Use the provided prompt or fall back to input
      const actualPrompt = promptText || input;
      setRecentPrompt(actualPrompt);

      // Call the Gemini API directly
      const response = await runChat(actualPrompt);
      setResultData(response);
    } catch (err) {
      console.error("Error fetching from Gemini API:", err);
      setResultData("⚠️ Error connecting to Gemini API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Context.Provider
      value={{
        input,
        setInput,
        onSent,
        recentPrompt,
        resultData,
        loading,
        showResult,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
