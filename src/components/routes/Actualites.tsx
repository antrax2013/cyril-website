import ParagraphSeparator from "../tools/Paragraph-Separator";
import "../../scss/routes/Actualites.scss";
import SharePopup from "../tools/SharePopup";
import JsonLd from "../fragments/JsonLd";
import * as ActuLd from "../fragments/JsonLd/actu.json";
import CtaReserver from "../fragments/Ctas/Reserver";
import CtaExplorateurInv from "../fragments/Ctas/ExplorateurInvisible";

const Actualites = () => {
  return (
    <>
      <JsonLd data={ActuLd} />
      <div className="actualites">
        <div className="article">
          <h1>
            Actualités & Agenda : Géobiologie et explorations dans les Yvelines
            (78)
          </h1>
          <section className="icon-panel">
            <SharePopup url={window.location.href} title="Les actualités" />
          </section>
          <p>
            Retrouvez les prochaines initiations, explorations de terrain et
            conférences autour de la géobiologie à Saint-Quentin-en-Yvelines et
            dans les Yvelines.
          </p>
          <p>
            Ces événements sont destinés aux débutants, comme aux initiés,
            souhaitant explorer l’autonomie et les énergies sous toutes leurs
            formes. Que ce soit pour comprendre la géobiologie (
            <b>réseaux géomagnétiques</b>, <b>failles</b>, <b>veines d’eau</b>,{" "}
            <b>cheminées cosmo-telluriques</b>) par curiosité ou pour se
            perfectionner, chaque rencontre favorise la diffusion de la
            connaissance, le partage et la reconnexion au vivant.
          </p>
          <p>
            Mes activités se déroulent principalement sur
            Saint-Quentin-en-Yvelines : Plaisir, Guyancourt, Maurepas... ou en
            forêt de Rambouillet.
          </p>
          <ParagraphSeparator />
          <h2>Agenda & Actualités de la Géobiologie dans les Yvelines (78)</h2>
          <section className="paragraphe-1">
            <h3>
              Initiation à la Géobiologie « Explorateur de l’Invisible » à
              Guyancourt (78)
            </h3>
            <p>
              <i>
                Cycle complet de 4 modules pour <b>débutants</b> — Sans
                prérequis
              </i>
            </p>
            <p>
              Apprenez à <b>décoder</b>, par vous-même, les énergies des lieux,
              comprendre les failles, détecter les veines d’eau souterraines et
              mesurer l'impact des réseaux géomagnétiques et des présences
              subtiles sur les êtres vivants.
            </p>
            <h4>
              📅 Partie 2 : Module 3 & 4 - Dim. 17 janvier 2027 de 09h à 17h30
            </h4>
            <ul>
              <li>
                <b>Module 3 : </b> Identification des <b>failles</b> et des{" "}
                <b>veines d’eau</b> souterraines ainsi que leurs répercussions
                sur les êtres vivants.
              </li>
              <li>
                <b>Module 4 : </b> Découverte des principaux réseaux
                géomagnétiques :{" "}
                <b>Hartmann, Curry, Peyré, Grand Diagonal...</b>
              </li>
              <li>
                <b>Pause déjeuner : </b>Repas partagé convivial sur place entre
                participants.
              </li>
            </ul>
            <p>
              💶 <b>Tarif des modules :</b> 60 € par module indépendant |{" "}
              <b>Tarif cycle complet :</b> 200 € les 4 modules pour toute
              inscription à l'intégralité du cycle.
              <br />
              <i>
                Possibilité de régler une partie du cursus en Ğ1 (monnaie libre)
                sur demande.
              </i>
            </p>
            <p>
              📍 <b>Lieu</b> : Cabinet Blowball — 1 rue Le Corbusier, 78280
              Guyancourt
              <br />
              📝 <b>Inscription obligatoire</b>
            </p>

            <div className="cta-container">
              <CtaReserver
                ctaText={"📝 Apprenez la géobio. avec moi"}
                title="Lien pour réserver un ou plusieurs modules du cycle « Explorateur de l’invisible »"
              />{" "}
              <CtaExplorateurInv
                ctaText={"Voir le contenu du cycle"}
                className={"cta-secondary"}
              />
            </div>
          </section>
          <ParagraphSeparator />

          <section className="paragraphe-3">
            <h3>
              Atelier de perfectionnement en géobiologie : les cheminées
              cosmo-telluriques
            </h3>
            <h4>📅 Dim. 07 février 2027 de 09h00 à 12h00 à Guyancourt.</h4>
            <p>
              Une matinée autour d’un moment convivial, nous prendrons le temps
              d’échanger sur nos pratiques, de partager nos expériences et de
              répondre aux questions de chacun. Après un bref rappel des notions
              abordées lors du module 2 de l’initiation, nous passerons à la
              pratique : protocole de protection, recherche des cheminées
              cosmo-telluriques au sein du cabinet et mise en pratique du
              protocole de départ des cheminées perçues comme gênantes.
            </p>
            <p>
              L’occasion de{" "}
              <em>
                réexpérimenter ensemble, de consolider nos acquis et de gagner
                en autonomie dans notre pratique.
              </em>
            </p>
            <p>
              💶 <b>Tarif de l'atelier :</b> 60 €
              <br />
              <i>
                Possibilité de régler une partie du cursus en Ğ1 (monnaie libre)
                sur demande.
              </i>
            </p>
            <p>
              📍 <b>Lieu</b> : Cabinet Blowball — 1 rue Le Corbusier, 78280
              Guyancourt
              <br />
              📝 <b>Inscription obligatoire</b>
              <br />
              🎓 <b>Prérequis</b> · avoir suivi le module 2 du cycle «
              Explorateur de l’invisible » ou une initiation équivalente.
              <br />
              👥 <b>Nombre de participants</b> · 4 à 6 personnes
            </p>
            <div className="cta-container">
              <CtaReserver
                ctaText={"📝 Participer à l’atelier"}
                title="Lien pour réserver un ou plusieurs place pour l’atelier de perfectionnement sur les cheminées cosmo-telluriques."
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Actualites;
