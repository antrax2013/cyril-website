import CtaAgenda from "../../fragments/Ctas/Agenda";
import CtaExplorateurInv from "../../fragments/Ctas/ExplorateurInvisible";
import ParagraphSeparator from "../../tools/Paragraph-Separator";
import CtaExplorations from "../../fragments/Ctas/Explorations";
import CtaGeobioSortieSensorielle from "../../fragments/Ctas/SortieSensorielle";
import CtaGeobiologiePerfectionnement from "../../fragments/Ctas/AteliersGeobiologiePerfectionnement";
import CtaReserver from "../../fragments/Ctas/Reserver";
import CtaContactMe from "../../fragments/Ctas/ContactMe";

import JsonLd from "../../fragments/JsonLd";
import * as ActuLd from "../../fragments/JsonLd/actu-geobio-2027.json";

const GeobioSQY2027 = () => {
  return (
    <>
      <JsonLd data={ActuLd} />
      <p>
        Je vous souhaite une très belle année 2027, riche en découvertes, en
        rencontres et en émerveillement.
      </p>
      <p>
        Cette nouvelle année sera l’occasion de poursuivre mes recherches et mes
        explorations géobiologiques, mais aussi de vous proposer de nouvelles
        façons d’expérimenter et d’explorer le monde du subtil à
        Saint-Quentin-en-Yvelines et ses environs.
      </p>
      <p>
        Découvrir, apprendre, approfondir et explorer : autant de façons de
        cheminer vers une meilleure compréhension des lieux et de développer
        progressivement son autonomie.
      </p>
      <ParagraphSeparator />
      <h2>Poursuivre son initiation à la géobiologie</h2>
      <p>
        Le cycle « Explorateur de l’invisible » se poursuivra le dimanche 17
        janvier 2027 à Guyancourt.
      </p>
      <ul>
        <li>
          <b>09h - 12h30 : Module 3</b>, failles et veines d’eau.
        </li>
        <li>
          <b>14h - 17h30 : Module 4</b>, réseaux géomagnétiques.
        </li>
      </ul>
      <p>
        Ce cycle d’initiation à la géobiologie permet d’acquérir progressivement
        les bases nécessaires à l’exploration d’un lieu, en associant théorie,
        pratique et expérimentation.
      </p>
      <p>
        L’objectif n’est pas seulement de détecter des phénomènes, mais
        d’apprendre à observer les signaux faibles, comprendre les interactions
        et décrypter ce que le lieu nous raconte.
      </p>
      <p>
        <b>💶 Tarif :</b> 60 € par module.
      </p>
      <div className="cta-container">
        <CtaExplorateurInv
          className={"cta-tertiary"}
          ctaText={
            "Découvrir le cycle d’initiation « Explorateur de l’invisible »"
          }
        />
      </div>
      <ParagraphSeparator />
      <h2>Les ateliers de perfectionnement en géobiologie</h2>
      <p>
        L’initiation constitue un premier pas vers l’autonomie. Au fil de la
        pratique, de nouvelles questions émergent, certaines difficultés
        apparaissent et le besoin d’échanger avec d’autres pratiquants se fait
        ressentir.
      </p>
      <p>
        C’est dans cet esprit que je propose désormais des ateliers de
        perfectionnement en géobiologie.
      </p>
      <h3>Premier atelier : les cheminées cosmo-telluriques</h3>
      <h4>Dimanche 7 février 2027, de 9h à 12h à Guyancourt.</h4>
      <p>
        Autour d’un moment convivial, nous prendrons le temps d’échanger sur nos
        pratiques depuis l’initiation, de partager nos expériences et de
        répondre aux questions de chacun.
      </p>
      <p>
        Après un bref rappel des notions abordées lors de l’initiation, nous
        passerons à la pratique :
      </p>
      <ul>
        <li>Protocole de protection.</li>
        <li>Recherche des cheminées cosmo-telluriques au sein du cabinet.</li>
        <li>
          Mise en pratique du protocole de départ des cheminées perçues comme
          gênantes.
        </li>
      </ul>
      <p>
        L’occasion de réexpérimenter ensemble, de consolider nos acquis et de
        gagner en autonomie dans notre pratique.
      </p>
      <ul>
        <li>
          <b>🎓 Prérequis :</b> avoir suivi le module 2 du cycle « Explorateur
          de l’invisible » ou une initiation équivalente.
        </li>
        <li>
          <b>👥 Nombre de participants :</b> 4 à 6 personnes.
        </li>
        <li>
          <b>💶 Tarif :</b> 60 € l’atelier.
        </li>
      </ul>
      <div className="cta-container">
        <CtaReserver ctaText={"📝 Participer à l’atelier"} />
        <CtaGeobiologiePerfectionnement className={"cta-tertiary"} />{" "}
      </div>
      <ParagraphSeparator />
      <h2>Les sorties sensorielles : un premier pas vers le subtil</h2>
      <p>
        Et si une balade en pleine nature était un premier pas vers le subtil ?
      </p>
      <p>
        Je proposerai cette année des sorties sensorielles à
        Saint-Quentin-en-Yvelines pour prendre le temps d’éveiller ses sens,
        d’être à l’écoute de ses ressentis et de découvrir autrement les lieux
        qui nous entourent.
      </p>
      <p>
        Ces balades seront accessibles à toutes et à tous, sans connaissance
        préalable en géobiologie.
      </p>
      <p>
        Une invitation à ralentir, à observer et à porter un autre regard sur
        notre environnement.
      </p>
      <p>Les premières dates seront communiquées prochainement.</p>
      <div className="cta-container">
        <CtaGeobioSortieSensorielle className={"cta-tertiary"} />{" "}
        <CtaAgenda className={"cta-secondary"} />
      </div>
      <ParagraphSeparator />
      <h2>De nouvelles explorations géobiologiques en 2027</h2>
      <p>
        Après mes recherches autour de la fontaine Saint-Sauveur à Maurepas,
        j’ai amorcé en 2026 l’étude de la fontaine Saint-Martin à
        Jouars-Pontchartrain.
      </p>
      <p>
        Cette exploration se poursuivra en 2027 afin d’approfondir mes
        observations et de poursuivre mes recherches sur ce lieu.
      </p>
      <p>
        Les sorties d’exploration sur le terrain seront également l’occasion,
        pour les personnes déjà initiées, de continuer à pratiquer ensemble et
        de confronter leurs observations et leurs ressentis.
      </p>
      <div className="cta-container">
        <CtaExplorations className={"cta-tertiary"} />
      </div>
      <ParagraphSeparator />
      <h2>Cheminer ensemble en 2027</h2>
      <p>
        Que vous souhaitiez découvrir le monde du subtil, apprendre les bases de
        la géobiologie, approfondir votre pratique ou participer à des
        explorations sur le terrain, différentes activités vous sont proposées à
        Saint-Quentin-en-Yvelines.
      </p>
      <p>
        Une possibilité de règlement en Ğ1 est également proposée sur demande.
      </p>
      <div className="cta-container">
        <CtaAgenda /> <CtaContactMe />
      </div>
      <p>
        Au plaisir de vous retrouver et de cheminer ensemble en cette nouvelle
        année.
      </p>
      <p>🐾 Cyril 🐾</p>
    </>
  );
};

export default GeobioSQY2027;
