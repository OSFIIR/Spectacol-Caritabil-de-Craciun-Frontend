import React from "react";
import "./Team.scss";

import TeamIntro from "../../components/TeamIntro/TeamIntro";
import Organization from "../../components/Organization/Organization";
import TeamCarusel from "../../components/TeamCarusel/TeamCarusel";

const Team = () => {
 return(
  <section className="team-page">
    <TeamIntro />
    <Organization />
    <TeamCarusel />
  </section>
 );
}

export default Team;