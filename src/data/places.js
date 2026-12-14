// Lieux de guideme.bzh : une fiche par fichier dans ./places/.
import { withDrafts, withHero, withPublished, finalizePlace } from './placeFinalize.js';

export * from './meta.js';
import pointeDuRaz from './places/pointe-du-raz.js';
import baieDesTrepasses from './places/baie-des-trepasses.js';
import pointeDuVan from './places/pointe-du-van.js';
import audierne from './places/audierne.js';
import menezDregan from './places/menez-dregan.js';
import pointeDuMillier from './places/pointe-du-millier.js';
import reserveCapSizun from './places/reserve-cap-sizun.js';
import pontCroix from './places/pont-croix.js';
import ileDeSein from './places/ile-de-sein.js';
import locronan from './places/locronan.js';
import douarnenez from './places/douarnenez.js';
import phareEckmuhl from './places/phare-eckmuhl.js';
import concarneau from './places/concarneau.js';
import pontAven from './places/pont-aven.js';
import phareArMen from './places/phare-ar-men.js';
import phareTevennec from './places/phare-tevennec.js';
import phareVieille from './places/phare-vieille.js';
import phareSein from './places/phare-sein.js';
import phareKereon from './places/phare-kereon.js';
import phareJument from './places/phare-jument.js';
import phareCreach from './places/phare-creach.js';
import phareStiff from './places/phare-stiff.js';
import phareFour from './places/phare-four.js';
import pharePierresNoires from './places/phare-pierres-noires.js';
import phareIleVierge from './places/phare-ile-vierge.js';
import phareSaintMathieu from './places/phare-saint-mathieu.js';
import pharePetitMinou from './places/phare-petit-minou.js';
import phareTrezien from './places/phare-trezien.js';
import phareBatz from './places/phare-batz.js';
import pharePortzic from './places/phare-portzic.js';
import pharePenfret from './places/phare-penfret.js';
import phareKermorvan from './places/phare-kermorvan.js';
import phareNividic from './places/phare-nividic.js';
import pointeDeLaTorche from './places/pointe-de-la-torche.js';
import tronoen from './places/tronoen.js';
import portDuGuilvinec from './places/port-du-guilvinec.js';
import rochersSaintGuenole from './places/rochers-saint-guenole.js';
import chateauPontLAbbe from './places/chateau-pont-l-abbe.js';
import languidou from './places/languidou.js';
import usineAGaletsTreguennec from './places/usine-a-galets-treguennec.js';
import sainteMarine from './places/sainte-marine.js';
import quelarn from './places/quelarn.js';
import ileTristan from './places/ile-tristan.js';
import plomarch from './places/plomarch.js';
import alleeCouverteLesconil from './places/allee-couverte-lesconil.js';
import portMusee from './places/port-musee.js';
import diableDuJuch from './places/diable-du-juch.js';
import quimper from './places/quimper.js';
import cathedraleQuimper from './places/cathedrale-quimper.js';
import locmariaQuimper from './places/locmaria-quimper.js';
import menezHom from './places/menez-hom.js';
import sainteAnneLaPalud from './places/sainte-anne-la-palud.js';
import gorgesDuStangala from './places/gorges-du-stangala.js';
import vireCourt from './places/vire-court.js';
import kerdevot from './places/kerdevot.js';
import quilinen from './places/quilinen.js';
import pointeDePenHir from './places/pointe-de-pen-hir.js';
import camaretTourVauban from './places/camaret-tour-vauban.js';
import alignementsLagatjar from './places/alignements-lagatjar.js';
import abbayeLandevennec from './places/abbaye-landevennec.js';
import grottesDeMorgat from './places/grottes-de-morgat.js';
import ileViergeCrozon from './places/ile-vierge-crozon.js';
import pointeDeDinan from './places/pointe-de-dinan.js';
import huelgoat from './places/huelgoat.js';
import montSaintMichelDeBrasparts from './places/mont-saint-michel-de-brasparts.js';
import trevarez from './places/trevarez.js';
import enclosPleyben from './places/enclos-pleyben.js';
import archipelGlenan from './places/archipel-glenan.js';
import quimperle from './places/quimperle.js';



// Lieux annoncés, sans fiche pour l'instant
const SOON = [];

export const PLACES = withDrafts([pointeDuRaz, baieDesTrepasses, pointeDuVan, ileDeSein, audierne, menezDregan, pointeDuMillier, reserveCapSizun, pontCroix, douarnenez, locronan, phareEckmuhl, concarneau, pontAven, phareArMen, phareTevennec, phareVieille, phareSein, phareKereon, phareJument, phareCreach, phareNividic, phareStiff, phareFour, pharePierresNoires, phareIleVierge, phareSaintMathieu, pharePetitMinou, phareTrezien, phareBatz, pharePortzic, pharePenfret, phareKermorvan, pointeDeLaTorche, tronoen, portDuGuilvinec, rochersSaintGuenole, chateauPontLAbbe, languidou, usineAGaletsTreguennec, sainteMarine, quelarn, ileTristan, plomarch, alleeCouverteLesconil, portMusee, diableDuJuch, quimper, cathedraleQuimper, locmariaQuimper, menezHom, sainteAnneLaPalud, gorgesDuStangala, vireCourt, kerdevot, quilinen, pointeDePenHir, camaretTourVauban, alignementsLagatjar, abbayeLandevennec, grottesDeMorgat, ileViergeCrozon, pointeDeDinan, huelgoat, montSaintMichelDeBrasparts, trevarez, enclosPleyben, archipelGlenan, quimperle, ...SOON].map(withHero).map(withPublished)).map(finalizePlace);

export const getPlace = (id) => PLACES.find((p) => p.id === id);

// Contrôle : chaque lieu a une sous-région
PLACES.forEach((p) => { if (p.available && !p.region) console.warn('Lieu sans sous-région :', p.id); });
