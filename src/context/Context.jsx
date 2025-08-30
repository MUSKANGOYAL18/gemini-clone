import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index, nextWorld) => {
        setTimeout(() => {
            setResultData((prev) => prev + nextWorld);

        }, 75 * index);

    };

    const newChat = () => {
        setLoading(false)
        setShowResult(false)
    }

    const onSent = async (prompt, isNew = true) => {
        setResultData("");
        setLoading(true);
        setShowResult(true);

        let currentPrompt = prompt !== undefined ? prompt : input;

        if (isNew) {   // ✅ only add when it's a new prompt
            setPrevPrompts(prev => [...prev, currentPrompt]);
        }
        setRecentPrompt(currentPrompt);

        let response;
        response = await runChat(currentPrompt);




        try {


            let responseArray = response.split("**");
            let newResponse = "";
            for (let i = 0; i < responseArray.length; i++) {
                if (i % 2 === 1) {
                    newResponse += "<b>" + responseArray[i] + "</b>";
                } else {
                    newResponse += responseArray[i];
                }
            }
            let newResponse2 = newResponse.split("*").join("<br/>");

            let newResponseArray = newResponse2.split(" ");
            for (let i = 0; i < newResponseArray.length; i++) {
                const nextWord = newResponseArray[i];
                delayPara(i, nextWord + " ");
            }
        } catch (error) {
            console.error("Error in onSent:", error);
            setResultData("⚠️ Something went wrong. Try again.");
        }

        setLoading(false);
        setInput("");
    };






    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;
