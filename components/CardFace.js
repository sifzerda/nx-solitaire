import { memo } from "react";
import { cardFaceStyle } from "./gameAssets";

const CardFace = memo(function CardFace({ card, cover = false }) {
  return (
    <span role="img" aria-label={card.id} className={`solitaire-card-face${cover ? " solitaire-card-face-cover" : ""}`} style={cardFaceStyle(card.image)} />
  );
});

export default CardFace;
