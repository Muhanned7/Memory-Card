import { useEffect } from "react";

function Card({url, title, onSelect}){
   return (
    <div className="cardStyle" onClick={onSelect}>
    <img src={url} alt={title} className="imageStyle" />
    </div>
   );
}

export default Card;