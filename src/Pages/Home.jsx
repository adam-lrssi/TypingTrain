import React, { useState, useEffect, useCallback, useRef } from 'react';
import Keyboard from '../composant/Keyboard';

const Home = () => {
  const [targetText, setTargetText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const letterRefs = useRef([]);

  // FONCTION GÉNÉRATRICE : Appelle une API de conseils/faits aléatoires
  const fetchContent = async () => {
    setIsLoading(true);
    try {
      // On utilise l'API Advice Slip (très stable)
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      
      // Nettoyage de la phrase (minuscules, sans ponctuation complexe)
      const rawText = data.slip.advice.toLowerCase();
      const cleanText = rawText.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
      
      setTargetText(cleanText);
    } catch (error) {
      console.error("Erreur API, chargement phrase de secours");
      setTargetText("la connexion a echoue mais la pratique continue quand meme");
    } finally {
      setIsLoading(false);
      setUserInput("");
      setStartTime(null);
      setIsFinished(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  // Calcul du WPM
  useEffect(() => {
    if (startTime && !isFinished) {
      const interval = setInterval(() => {
        const minutes = (Date.now() - startTime) / 60000;
        setWpm(Math.round((userInput.length / 5) / minutes) || 0);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [startTime, userInput.length, isFinished]);

  const handleKeyDown = useCallback((e) => {
    if (isLoading || (isFinished && e.key !== "Tab")) return;
    
    if (e.key === "Tab") {
      e.preventDefault();
      fetchContent();
      return;
    }

    if (e.key.length > 1 && e.key !== "Backspace") return;
    if (e.key === " ") e.preventDefault();
    if (!startTime && e.key.length === 1) setStartTime(Date.now());

    if (e.key === "Backspace") {
      setUserInput(prev => prev.slice(0, -1));
    } else if (userInput.length < targetText.length) {
      const nextInput = userInput + e.key;
      setUserInput(nextInput);
      if (nextInput.length === targetText.length) setIsFinished(true);
    }
  }, [userInput, targetText, isFinished, startTime, isLoading]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const getCaretStyle = () => {
    const el = letterRefs.current[userInput.length];
    if (!el) return { opacity: 0 };
    return {
      left: el.offsetLeft,
      top: el.offsetTop + 8,
      height: el.offsetHeight * 0.7,
      display: 'block'
    };
  };

  const accuracy = userInput.length > 0 
    ? Math.round((userInput.split('').filter((c, i) => c === targetText[i]).length / userInput.length) * 100) 
    : 100;

  if (isLoading) return <div className="typing-container"><p>Génération de la phrase...</p></div>;

  const words = targetText.split(" ");
  let charCounter = 0;

  return (
    <div className="typing-container">
      <div className="stats-container">
        <div className="stat-item"><span>wpm</span>{wpm}</div>
        <div className="stat-item"><span>acc</span>{accuracy}%</div>
      </div>

      <div className="word-wrapper">
        {!isFinished && <div className="custom-caret" style={getCaretStyle()} />}
        {words.map((word, wIdx) => (
          <span key={wIdx} className="word">
            {word.split("").map((char) => {
              const index = charCounter++;
              const status = index < userInput.length ? (userInput[index] === char ? "correct" : "incorrect") : "";
              return (
                <span key={index} ref={el => letterRefs.current[index] = el} className={`letter ${status}`}>
                  {char}
                </span>
              );
            })}
            {wIdx < words.length - 1 && (() => {
              const index = charCounter++;
              const status = index < userInput.length ? (userInput[index] === " " ? "correct" : "incorrect") : "";
              return (
                <span key={index} ref={el => letterRefs.current[index] = el} className={`letter ${status}`}>&nbsp;</span>
              );
            })()}
          </span>
        ))}
      </div>

      {!isFinished && (
        <Keyboard activeKey={targetText[userInput.length]} />
      )}

      {isFinished && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Résultat</h2>
            <div className="modal-stats">
              <div className="stat-card"><span className="value">{wpm}</span><span>WPM</span></div>
              <div className="stat-card"><span className="value">{accuracy}%</span><span>ACC</span></div>
            </div>
            <button className="restart-btn" onClick={fetchContent}>Suivant (Tab)</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;