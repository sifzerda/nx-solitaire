// components/Solitaire.js

"use client";

import { useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import useGameStore from "../store/useGameStore";
import TableauColumn from "./TableauColumn";
import FoundationPile from "./FoundationPile";
import StockArea from "./StockArea";
import createGame from "./createGame";
import { disposePointerDrag } from "./usePointerDrag";

// Load the celebration and fireworks package only when needed.
const WinScreen = dynamic(() => import("./WinScreen"), { ssr: false });
const FOUNDATION_INDICES = [0, 1, 2, 3];
const TABLEAU_INDICES = [0, 1, 2, 3, 4, 5, 6];
const BUTTON_CLASS = "solitaire-button px-2 py-2 text-xs uppercase tracking-[0.25em] focus-visible:outline-2 focus-visible:outline-white";
export default function Solitaire() {
  const initialized = useRef(false);
  const initializeGame = useGameStore(state => state.initializeGame);
  // Subscribe to the boolean rather than rerendering the board on every foundation move.
  const hasWon = useGameStore(state => state.foundations.length === 4 && state.foundations.every(pile => pile.length === 13));
  const undo = useGameStore(state => state.undo);
  const showHint = useGameStore(state => state.showHint);
  const restartGame = useCallback(() => initializeGame(createGame()), [initializeGame]);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      restartGame();
    }
    return disposePointerDrag;
  }, [restartGame]);

  return (
    <div className="bg-black w-full min-w-0 flex-1">
      <div className="mx-auto w-full max-w-[850px] min-w-0 p-1 sm:p-2 md:p-4 bg-[url('/paper.webp')] bg-cover border-5 border-ridged border-green-900 flex flex-col select-none touch-none min-h-150 sm:min-h-200 md:min-h-200" style={{ overscrollBehavior: "contain" }}>
        <div className="solitaire-board mx-auto">
          <div className="solitaire-grid">
            <div className="solitaire-actions">
              <button type="button" className={BUTTON_CLASS} onClick={undo}>Undo</button>
              <button type="button" className={BUTTON_CLASS} onClick={showHint}>Hint</button>
              <button type="button" className={BUTTON_CLASS} onClick={restartGame}>New Game</button>
            </div>
            <div className="col-span-3"><StockArea /></div>
            {FOUNDATION_INDICES.map(index => <FoundationPile key={index} index={index} />)}
            {TABLEAU_INDICES.map(index => <TableauColumn key={index} index={index} />)}
          </div>
        </div>
        {hasWon && <WinScreen onRestart={restartGame} />}
      </div>
    </div>
  );
}
