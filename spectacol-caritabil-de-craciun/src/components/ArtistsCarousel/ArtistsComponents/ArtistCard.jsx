import React from "react";
import artist1 from "../../../assets/artists/ACOUSTICBOYZ3.jpeg"
import "./ArtistCard.css"


const ArtistCard = ({image=artist1, name="AcusticBoyz"}) => {
 return (
      <article className="artist-card">
            <div className="artist-card-photo-wrap">
                  <span className="artist-card-span"/>
                  <img src={image} alt={`Poza ${name}`} className="artist-card-photo" />
            </div>
      </article>
 );
};

export default ArtistCard;
