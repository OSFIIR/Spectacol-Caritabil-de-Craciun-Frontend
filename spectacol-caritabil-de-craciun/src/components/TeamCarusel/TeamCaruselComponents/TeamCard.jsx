import "./TeamCard.css";

const TeamCard = ({
  image = "",
  name = "Numele Membrului din Echipa",
  position = "Pozitia Ocupata",
  email = "prenume.nume@osfiir.ro",
}) => {
  return (
    <article className="team-card">
      <div className="team-card-photo-wrap">
        <span className="team-card-span"/>
        <img src={image} alt={`Poza ${name}`} className="team-card-photo" />
      </div>

      <div className="team-card-info">
        <p className="team-card-name">{name}</p>
        <p className="team-card-position">{position}</p>
        <a className="team-card-email" href={`mailto:${email}`}>
          {email}
        </a>
      </div>
    </article>
  );
};

export default TeamCard;
