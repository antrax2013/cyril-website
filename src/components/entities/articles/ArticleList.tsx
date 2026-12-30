import ApprendreALireUnLieuThumbnail from "../../../assets/articles/apprendre-a-lire-un-lieu/apprendre-a-lire-un-lieu-img-thumbnail.jpg";
import CupuleThumbnail from "../../../assets/cupules/cupules-thumbnail.jpg";
import MunayKiThumbnail from "../../../assets/munay-ki/munay-ki-thunbnail.jpg";
import ComAnnimalThumbnail from "../../../assets/la-communication-animale/com-animale-thumbnail.jpg";
import EntretienTambourThumbnail from "../../../assets/ressources/entretien-tambours/entretien-tambour-thumbnail.jpg";
import PortesOuvertesBBNov2026Thumbnail from "../../../assets/articles/po-blowball-nov-2026/Portes ouvertes vers le bien-être.jpg";
import PkoiInitierGeobioParExploXphumbnail from "../../../assets/articles/geobio-pratique-experience/Apprendre la géobiologie en forêt2.jpg";
import OutilsRestentDansTirroirThumbnail from "../../../assets/articles/outils-tirroir/outils-geobiologie-tiroir-300px.jpg";
import Geobio2027Thumbnail from "../../../assets/articles/geobio-2027/vignette-2027-300x169.png";

import { iCard } from "../../fragments/CardList/ICard";
import Cupule from "../../routes/Geobiologie/Cupule";
import Les9RitesMunayKi from "../../routes/Les-9-rites-du-munay-ki";
import MessageAnimal from "../../routes/Message-animal";
import EntretienTambourChamanique from "../../routes/Ressources/entretien-tambour-chamanique";
import PortesOuvertesBBNov2026 from "../../routes/Articles/portes-ouvertes-blowball-guyancourt-novembre-2026";
import PkoiInitierGeobioParExploXp from "../../routes/Articles/pkoi-initier-geobio-par-explo-xp";
import OutilsRestentDansTirroir from "../../routes/Articles/outils-restent-dans-tirroir";
import LireUnLieu from "../../routes/Articles/lire-un-lieu";
import GeobioSQY2027 from "../../routes/Articles/geobiologie-saint-quentin-en-yvelines-2027";

export const ArticleList: iCard[] = (
  [
    {
      slug: "geobiologie-saint-quentin-en-yvelines-2027",
      h1: "2027 : de nouvelles façons d’explorer l’invisible",
      date: new Date("2027-01-02"),
      tags: [
        "Géobiologie",
        "Cycle initiation",
        "Exploration",
        "Explorateur de l’invisible",
        "Transmission",
      ],
      thumbnail: {
        path: Geobio2027Thumbnail,
        className: "img",
        alt: "2027 : de nouvelles façons d’explorer l’invisible en géobiologie à Saint-Quentin-en-Yvelines, sur fond de paysage naturel au lever du soleil.",
      },
      content: <GeobioSQY2027 />,
      type: "Article",
    },

    {
      slug: "pratiquer-apres-initiation-geobiologie",
      h1: "Quand les outils restent dans le tiroir après une initiation à la géobiologie.",
      date: new Date("2026-12-05"),
      tags: [
        "Géobiologie",
        "Cycle initiation",
        "Exploration",
        "Explorateur de l’invisible",
        "Transmission",
      ],
      thumbnail: {
        path: OutilsRestentDansTirroirThumbnail,
        className: "img",
        alt: "Vos outils sont restés dans le tiroir après votre initiation à la géobiologie ? Refaire un exercice dans un lieu familier peut vous aider à vous y remettre.",
      },
      content: <OutilsRestentDansTirroir />,
      type: "Article",
    },
    {
      slug: "initiation-geobiologie-exploration-experience",
      h1: "Pourquoi s’initier à la géobiologie par l’exploration et l’expérience ?",
      date: new Date("2026-11-11"),
      tags: [
        "Géobiologie",
        "Cycle initiation",
        "Exploration",
        "Explorateur de l’invisible",
        "Transmission",
      ],
      thumbnail: {
        path: PkoiInitierGeobioParExploXphumbnail,
        className: "img",
        alt: "Trois personnes explorent une clairière autour d’une pierre levée, entre prise de notes, pratique des baguettes et échanges.",
      },
      content: <PkoiInitierGeobioParExploXp />,
      type: "Article",
    },
    {
      slug: "portes-ouvertes-blowball-guyancourt-novembre-2026",
      h1: "Portes ouvertes cabinet Blowball à Guyancourt - retour sur la matinée",
      date: new Date("2026-11-26"),
      tags: [
        "Géobiologie",
        "Portes ouvertes",
        "Cabinet Blowball",
        "Conférence",
        "Saint-Sauveur",
      ],
      thumbnail: {
        path: PortesOuvertesBBNov2026Thumbnail,
        className: "img",
        alt: "Une jeune femme observant un paysage et se questionnant.",
      },
      content: <PortesOuvertesBBNov2026 />,
      type: "Evénement",
    },
    {
      slug: "lire-un-lieu",
      h1: "Lire un lieu : d’une découverte à l’autre",
      date: new Date("2026-10-22"),
      tags: [
        "Géobiologie",
        "Exploration",
        "Lecture de lieu",
        "Explorateur de l’invisible",
        "Cycle initiation",
      ],
      thumbnail: {
        path: ApprendreALireUnLieuThumbnail,
        className: "img",
        alt: "Une jeune femme observant un paysage et se questionnant.",
      },
      content: <LireUnLieu />,
      type: "Article",
    },
    {
      slug: "entretien-tambour-chamanique-peau",
      h1: "Prendre soin de votre tambour en période de fortes chaleurs et d’air sec",
      date: new Date("2026-06-08"),
      tags: ["Chamanisme", "Tambour", "Entretien", "Conseils"],
      thumbnail: {
        path: EntretienTambourThumbnail,
        className: "img",
        alt: "Un monsieur en train de prendre soin de son tambour en peau.",
      },
      content: <EntretienTambourChamanique />,
      type: "Article",
    },
    {
      slug: "les-cupules",
      h1: "Les cupules",
      date: new Date("2025-02-19"),
      tags: ["Géobiologie", "Exploration", "Géologie"],
      thumbnail: {
        path: CupuleThumbnail,
        className: "img",
        alt: "Un main toucnaht des cupules avec respect.",
      },
      content: <Cupule />,
      type: "Article",
    },
    {
      slug: "les-9-rites-munay-ki",
      h1: "Les 9 rites Munay-Ki",
      date: new Date("2024-11-24"),
      tags: ["Munay-Ki", "Andes", "Transmission", "Subtil"],
      thumbnail: {
        path: MunayKiThumbnail,
        className: "img",
        alt: "Un instant de transmission et de partage entre deux humains entourés des quatre esprits gardiens des andes: le serpent, le jaguar, le colibris et le condor.",
      },
      content: <Les9RitesMunayKi />,
      type: "Article",
    },
    {
      slug: "la-communication-animale",
      h1: "La communication animale",
      date: new Date("2025-11-05"),
      tags: ["Communication animale", "Annimaux", "Subtil"],
      thumbnail: {
        path: ComAnnimalThumbnail,
        className: "img",
        alt: "Une dame en compagnie de son chien et de son chat, partageant un moment complice avec eux.",
      },
      content: <MessageAnimal />,
      type: "Article",
    },
  ] as iCard[]
).sort((a, b) => b.date.getTime() - a.date.getTime());
