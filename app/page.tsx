"use client";

import { useState, useEffect } from "react";
import { createDeck, calculateScore, Card as CardType } from "../utils/blackjack";
import Card from "../components/Card";

type GameState = "idle" | "playing" | "dealerTurn" | "won" | "lost" | "push" | "bust";

export default function Home() {
  const [deck, setDeck] = useState<CardType[]>([]);
  const [playerHand, setPlayerHand] = useState<CardType[]>([]);
  const [dealerHand, setDealerHand] = useState<CardType[]>([]);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [message, setMessage] = useState("");

  const playerScore = calculateScore(playerHand);
  const dealerScore = calculateScore(dealerHand);

  const startNewGame = () => {
    const newDeck = createDeck();
    const pHand = [newDeck.pop()!, newDeck.pop()!];
    const dHand = [newDeck.pop()!, newDeck.pop()!];

    setDeck(newDeck);
    setPlayerHand(pHand);
    setDealerHand(dHand);
    setGameState("playing");
    setMessage("Your turn! Hit or Stand?");
  };

  const hit = () => {
    if (gameState !== "playing") return;

    const newDeck = [...deck];
    const card = newDeck.pop()!;
    const newHand = [...playerHand, card];

    setDeck(newDeck);
    setPlayerHand(newHand);

    if (calculateScore(newHand) > 21) {
      setGameState("bust");
      setMessage("Oh no! You busted! 💥");
    }
  };

  const stand = () => {
    if (gameState !== "playing") return;
    setGameState("dealerTurn");
  };

  // Dealer Logic
  useEffect(() => {
    if (gameState === "dealerTurn") {
      let currentDeck = [...deck];
      let currentHand = [...dealerHand];
      let score = calculateScore(currentHand);

      const playDealer = async () => {
        // Small delay for "thinking" effect
        await new Promise(r => setTimeout(r, 600));

        while (score < 17) {
          const card = currentDeck.pop()!;
          currentHand = [...currentHand, card];
          score = calculateScore(currentHand);
          setDeck(currentDeck);
          setDealerHand(currentHand);
          await new Promise(r => setTimeout(r, 800)); // Delay between draws
        }

        determineWinner(score);
      };

      playDealer();
    }
  }, [gameState]);

  const determineWinner = (finalDealerScore: number) => {
    const finalPlayerScore = calculateScore(playerHand);

    if (finalDealerScore > 21) {
      setGameState("won");
      setMessage("Dealer busted! You win! 🎉");
    } else if (finalDealerScore > finalPlayerScore) {
      setGameState("lost");
      setMessage("Dealer wins! Better luck next time.");
    } else if (finalDealerScore < finalPlayerScore) {
      setGameState("won");
      setMessage("You win! Nice hand! 🏆");
    } else {
      setGameState("push");
      setMessage("It's a tie! Push.");
    }
  };

  return (
    <main className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-4 font-sans text-stone-800">
      
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-stone-700 tracking-tight mb-2">Blackjack</h1>
        <p className="text-stone-500">Beat the Dealer Bot to 21!</p>
      </div>

      {/* Game Board */}
      <div className="w-full max-w-2xl bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white">
        
        {/* Dealer Area */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <span className="text-2xl">🤖</span>
            </div>
            <div>
                <h2 className="font-bold text-stone-600">Dealer Bot</h2>
                {gameState !== "playing" && gameState !== "idle" && (
                    <span className="text-sm text-stone-400">Score: {dealerScore}</span>
                )}
            </div>
          </div>
          
          <div className="flex gap-[-4rem] justify-center h-40">
            {dealerHand.map((card, index) => (
              <div key={index} className="relative -ml-12 first:ml-0 transition-all duration-300">
                 <Card card={card} hidden={index === 0 && gameState === "playing"} />
              </div>
            ))}
            {dealerHand.length === 0 && (
                 <div className="w-24 h-36 bg-stone-200/50 rounded-xl border-2 border-dashed border-stone-300 flex items-center justify-center">
                    <span className="text-stone-400 text-sm">Waiting...</span>
                 </div>
            )}
          </div>
        </div>

        {/* Message Area */}
        <div className="h-16 flex items-center justify-center mb-6">
            <p className={`text-xl font-bold transition-all duration-300 ${
                gameState === 'won' ? 'text-green-500 scale-110' : 
                gameState === 'lost' || gameState === 'bust' ? 'text-red-400' : 
                'text-indigo-400'
            }`}>
                {message || "Press 'Deal' to start!"}
            </p>
        </div>

        {/* Player Area */}
        <div className="flex flex-col items-center">
          <div className="flex gap-[-4rem] justify-center h-40 mb-4">
            {playerHand.map((card, index) => (
               <div key={index} className="relative -ml-12 first:ml-0 transition-all duration-300">
                <Card card={card} />
              </div>
            ))}
             {playerHand.length === 0 && (
                 <div className="w-24 h-36 bg-stone-200/50 rounded-xl border-2 border-dashed border-stone-300 flex items-center justify-center">
                    <span className="text-stone-400 text-sm">Empty</span>
                 </div>
            )}
          </div>
          
          <div className="mb-6">
             <h2 className="font-bold text-stone-600 text-lg">You <span className="font-normal text-stone-400 text-base">({playerScore})</span></h2>
          </div>

          {/* Controls */}
          <div className="flex gap-4">
            {gameState === "idle" || gameState === "won" || gameState === "lost" || gameState === "push" || gameState === "bust" ? (
              <button 
                onClick={startNewGame}
                className="px-8 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95"
              >
                {gameState === "idle" ? "Deal Cards" : "Play Again"}
              </button>
            ) : (
              <>
                <button 
                  onClick={hit}
                  className="px-8 py-3 bg-stone-800 hover:bg-stone-900 text-white rounded-full font-bold shadow-lg shadow-stone-300 transition-all active:scale-95"
                >
                  Hit
                </button>
                <button 
                  onClick={stand}
                  className="px-8 py-3 bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-full font-bold shadow-lg shadow-stone-200 transition-all active:scale-95"
                >
                  Stand
                </button>
              </>
            )}
          </div>
        </div>

      </div>
      
      <div className="mt-8 text-stone-400 text-sm">
        Cute Blackjack • Built with Next.js
      </div>
    </main>
  );
}
