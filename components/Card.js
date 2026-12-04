// components/Card.js

"use client";

import Image from "next/image";
import { memo, useCallback } from "react";
import useGameStore from "../store/useGameStore";
import usePointerDrag from "./usePointerDrag";
import { CARD_CLASS } from "./cardSizing";

const Card = memo(function Card({ card, source }) {
  const { startDrag } = usePointerDrag();
  const id = card?.id;
  // Only the previously hinted and newly hinted cards need to rerender.
  const isHintCard = useGameStore(state => !!id && state.hint?.from?.cardId === id);
  const onPointerDown = useCallback(event => {
    if (!card) return;
    const state = useGameStore.getState();
    let cards;
    if (source.type === "tableau") {
      const pile = state.tableau[source.column];
      const index = pile?.findIndex(item => item.id === card.id) ?? -1;
      if (index < 0 || !pile[index].faceUp) return;
      cards = pile.slice(index);
    } else {
      const top = state.stock[state.stockIndex];
      if (top?.id !== card.id) return;
      cards = [top];
    }
    startDrag(event, { cards, source });
  }, [startDrag, card, source]);

  if (!card) return null;

  return (
    <div onPointerDown={onPointerDown} className={`${CARD_CLASS} relative overflow-hidden ${isHintCard ? "border-4 border-red-500 z-20" : ""}`}>
      <Image src={card.image} alt={card.id} fill draggable={false} loading="eager" className="object-contain pointer-events-none select-none" />
    </div>
  );

});

export default Card;