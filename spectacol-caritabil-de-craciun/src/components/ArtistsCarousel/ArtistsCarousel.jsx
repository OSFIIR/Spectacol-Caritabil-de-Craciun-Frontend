import imagineArtist from '../../assets/svg/card-artist-gol.svg'; 
import './ArtistsCarousel.scss';
import ArtistCard from './ArtistsComponents/ArtistCard.jsx';
import acoustic1 from '../../assets/artists/ACOUSTICBOYZ1 .jpeg';
import acoustic2 from '../../assets/artists/ACOUSTICBOYZ2.jpeg';
import acoustic3 from '../../assets/artists/ACOUSTICBOYZ3.jpeg';

const ArtistsCarousel = () => {
  return (
    <section className="artists-carousel-section">
      
      <div className="carousel-header">
        <div className="header-center">
          <h2 className="carousel-title">INVITAȚI SPECIALI</h2>
        </div>
      </div>
      <h3 className="artist-group-name">AcousticBoyz</h3>
      <div className="artist-group">
        {[acoustic1, acoustic2, acoustic3].map((img) => (
          <ArtistCard key={img} image={img} name="AcousticBoyz" />
        ))}
      </div>
    </section>
  );
};

export default ArtistsCarousel;