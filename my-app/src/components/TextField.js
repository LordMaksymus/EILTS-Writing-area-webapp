import React, { useState, useEffect } from "react"

function TextField() {
    const [text, setText] = useState(() => {
        return localStorage.getItem("written_text") || "";
    });

    const [countOfWords, setCountOfWords] = useState(() => {
        const saved = localStorage.getItem("written_text") || "";
        return calculateCountOfWords(saved);
    });

    useEffect(() => {
        localStorage.setItem("written_text", text);
    }, [text])

    return (<div className="textField">
        <p>Count of words in the text: {countOfWords} words</p>
        <textarea placeholder="Writing" value={text}
            onClick={(e) => {
                setCountOfWords(calculateCountOfWords(text));
            }}
            onChange={(e) => {
                const newText = e.target.value;
                setText(newText);
                setCountOfWords(calculateCountOfWords(newText));
            }} />


    </div>);
}

function calculateCountOfWords(text) {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(item => item !== "").length;
}

export default TextField;
