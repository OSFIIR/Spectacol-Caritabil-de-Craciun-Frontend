import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import TeamCard from "./TeamCaruselComponents/TeamCard";
import "./TeamCarusel.css";

import eliza from "../../assets/team/eliza.png";
import raluca from "../../assets/team/raluca.png";
import genelia from "../../assets/team/genelia.png";
import stefan from "../../assets/team/stefan.png";
import teo from "../../assets/team/teo.png";
import radu from "../../assets/team/radu.png";

const team = [
  {
    id: 1,
    name: "Iancu Raluca",
    position: "Responsabil PR",
    email: "raluca.iancu@osfiir.ro",
    image: raluca,
  },
  {
    id: 2,
    name: "Lungu Eliza",
    position: "Project Manager",
    email: "eliza.lungu@osfiir.ro",
    image: eliza,
  },
  {
    id: 3,
    name: "Moise Genelia",
    position: "Responsabil HR",
    email: "genelia.moise@osfiir.ro",
    image: genelia,
  },
  {
    id: 4,
    name: "Jianu Ștefan",
    position: "Responsabil Logistică",
    email: "stefan.jianu@osfiir.ro",
    image: stefan,
  },
  {
    id: 5,
    name: "Bătrânac Teodor",
    position: "Responsabil Vocațional",
    email: "teodor.batranac@osfiir.ro",
    image: teo,
  },
  {
    id: 6,
    name: "Radu Gabriel",
    position: "Responsabil FR",
    email: "gabriel.radu@osfiir.ro",
    image: radu,
  },
];

const TeamCarusel = () => {
  return (
    <section className="team-carusel">
      <h2 className="team-heading">Meet The Team</h2>
      <div className="carusel-wrap">
        <button
          type="button"
          className="swiper-button-prev team-prev"
          aria-label="Membrul anterior"
        />
        <button
          type="button"
          className="swiper-button-next team-next"
          aria-label="Membrul următor"
        />
        <Swiper
          className="carusel"
          modules={[Navigation, Pagination, Autoplay]}
          loop
          navigation={{ prevEl: ".team-prev", nextEl: ".team-next" }}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            968: { slidesPerView: 3, spaceBetween: 32 },
          }}
        >
          {team.map((t) => (
            <SwiperSlide key={t.id}>
              <TeamCard
                image={t.image}
                name={t.name}
                position={t.position}
                email={t.email}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TeamCarusel;
