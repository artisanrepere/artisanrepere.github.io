// Guides ajoutés le 10 décembre 2026 : check-list, devis, TVA réduite, délais de paiement, décennale.
// Chaque règle renvoie à une source officielle ; ce que les sources ne détaillent pas est écrit comme tel.
import { SRC, sources } from "./pages.mjs";
import "./content_a.mjs";
import "./content_b.mjs";

const LF = "https://www.legifrance.gouv.fr/";
Object.assign(SRC, {
  dgccrfDevis: { label: "economie.gouv.fr (DGCCRF) : fiche « Devis » (écrite le 20/01/2023)", url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/devis" },
  arrete2017: { label: "Légifrance : arrêté du 24 janvier 2017 sur la publicité des prix des prestations de dépannage, de réparation et d'entretien dans le bâtiment (article 2)", url: LF + "jorf/article_jo/JORFARTI000033935519" },
  l2411: { label: "Légifrance : Code des assurances, titre IV « L'assurance des travaux de construction » (articles L241-1 à L243-9)", url: LF + "codes/id/LEGISCTA000006142820/" },
  l2432: { label: "Légifrance : Code des assurances, article L243-2 (attestation d'assurance jointe aux devis et factures)", url: LF + "codes/article_lc/LEGIARTI000031010272" },
  l2433: { label: "Légifrance : Code des assurances, article L243-3 (sanction du défaut d'assurance)", url: LF + "codes/article_lc/LEGIARTI000006796023" },
  arrete2016: { label: "Légifrance : arrêté du 5 janvier 2016 fixant le modèle d'attestation d'assurance (article L243-2)", url: LF + "jorf/id/JORFTEXT000031824672" },
  l1321: { label: "Légifrance : Code de l'artisanat, article L132-1 (mentions d'assurance sur les devis et factures)", url: LF + "codes/article_lc/LEGIARTI000047362294" },
  tvaTravaux: { label: "impots.gouv.fr : « Quel taux de TVA appliquer pour les travaux réalisés dans les logements ? » (modifié le 14/10/2026)", url: "https://www.impots.gouv.fr/professionnel/questions/quel-taux-de-tva-appliquer-pour-les-travaux-realises-dans-les-logements" },
  ecoTva: { label: "economie.gouv.fr : « TVA à taux réduit : pour quels travaux ? »", url: "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mes-autres-impots-et-taxes/tva-taux-reduit-pour-quels-travaux" },
  f1301: { label: "impots.gouv.fr : formulaire 1301-SD (attestations remplacées par une mention sur le devis ou la facture)", url: "https://www.impots.gouv.fr/formulaire/1301-sd/tva-attestation-simplifiee-taux-reduit-pour-travaux-logements-de-plus-de-2-ans" },
  bofipTva: { label: "BOFiP-Impôts : TVA, travaux de rénovation, mention du client et photovoltaïque (ACTU-2025-00165)", url: "https://bofip.impots.gouv.fr/bofip/14835-PGP.html/ACTU-2025-00165" },
  delaisEco: { label: "economie.gouv.fr (DGCCRF) : « Délais de paiement : les règles à connaître » (écrite le 23/12/2025)", url: "https://www.economie.gouv.fr/dgccrf/Publications/Vie-pratique/Fiches-pratiques/delais-de-paiement" },
  l44110: { label: "Légifrance : Code de commerce, article L441-10 (délais de paiement, pénalités, indemnité forfaitaire)", url: LF + "codes/article_lc/LEGIARTI000038414392" },
  justiceInj: { label: "Justice.fr : « Recouvrement de dettes en France : injonction de payer et procédure simplifiée » (mis à jour le 06/02/2026)", url: "https://www.justice.fr/fiche/recouvrement-dettes-france-injonction-payer-procedure-simplifiee" }
});

const DATE = "2026-12-10";
const rep = (h) => `<div class="reponse">${h}</div>`;
const nsp = (h) => `<div class="alerte"><strong>Ce que les sources officielles ne détaillent pas.</strong> ${h}</div>`;
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
const faqHtml = (items) => `<h2>Questions fréquentes</h2>` + items.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("");
const ld = (cfg, p, faqs) => {
  const base = cfg.baseUrl.replace(/\/$/, "");
  const org = { "@type": "Organization", name: cfg.brand, url: base + "/" };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: p.title, description: p.desc, inLanguage: "fr", datePublished: p.date, dateModified: p.date, mainEntityOfPage: `${base}/${p.slug}/`, author: org, publisher: org },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
  ] });
};
const mk = (o) => { const p = { slug: o.slug, nav: null, date: DATE, title: o.title, desc: o.desc, body: (cfg) => o.body(cfg) }; p.jsonld = (cfg) => ld(cfg, p, o.faqs); return p; };
const suite = (...links) => `<h2>À lire ensuite (gratuit)</h2><ul>${links.map(([h, t]) => `<li><a href="{{ROOT}}${h}/">${t}</a></li>`).join("")}</ul>`;

// ---------- 1. Check-list ----------
const CASES = [
  ["Réception : obligatoire depuis le 1er septembre 2026", [
    ["J'ai choisi au moins une plateforme agréée pour recevoir mes factures (ou vérifié que mon logiciel de facturation est une « solution compatible »).", "liste", ["choisir-plateforme-agreee", "Choisir une plateforme : les bonnes questions"], "La liste officielle compte deux tableaux : les opérateurs immatriculés et ceux qui attendent leur immatriculation définitive. Vérifiez dans lequel figure le vôtre."],
    ["J'ai signé l'accord avec cette plateforme, et elle m'a désigné comme destinataire dans l'annuaire des factures.", "fiche6", ["annuaire-adresse-facturation", "L'annuaire et l'adresse de facturation"], ""],
    ["J'ai prévenu mes fournisseurs (matériaux, énergie, téléphone, internet, logiciels) de la plateforme qui reçoit mes factures.", "fiche4", ["recevoir-factures-fournisseurs", "Recevoir les factures de ses fournisseurs"], "Cette case vaut même si vous n'émettez aucune facture."]
  ]],
  ["Émission et e-reporting : au plus tard le 1er septembre 2027", [
    ["J'ai vérifié que je suis concerné : micro-entrepreneur et franchise en base de TVA compris.", "micro", ["micro-entrepreneur-franchise-tva", "Micro-entrepreneur : suis-je concerné ?"], ""],
    ["J'ai trié mes clients en trois groupes : professionnels établis en France (facture électronique), particuliers (e-reporting), clients à l'étranger (e-reporting).", "fiche7", ["e-reporting", "E-reporting : que faut-il transmettre ?"], ""],
    ["J'ai choisi comment j'émets mes factures (plateforme agréée ou logiciel compatible) et posé les bonnes questions : e-reporting inclus ? plafonds si l'offre est gratuite ? export de mes factures si je change ?", "fiche9", ["plateforme-gratuite", "Plateforme « gratuite » : ce que ça couvre"], "Un PDF envoyé par e-mail ne suffira plus entre entreprises françaises."]
  ]],
  ["Mes factures", [
    ["Mes fiches clients professionnels contiennent le SIREN du client et, si elle diffère de l'adresse de facturation, l'adresse de livraison (le chantier).", "faq", ["mentions-obligatoires", "Mentions obligatoires : ce qui est nouveau"], "Ce sont deux des quatre mentions ajoutées depuis le 1er septembre 2026."],
    ["Mes modèles de facture indiquent la catégorie de l'opération (livraison de biens, prestation de services, ou les deux) et, si j'ai opté pour la TVA sur les débits, cette option.", "faq", ["mentions-obligatoires", "Mentions obligatoires : ce qui est nouveau"], ""],
    ["Si je suis en franchise en base de TVA, ma facture porte « TVA non applicable, art. L. 223 et s. du CIBS » (la référence à l'article 293 B du CGI reste tolérée jusqu'au 31 décembre 2027). Si je suis sous-traitant et que mon client doit la TVA : mention « Auto-liquidation ».", "mentions", ["autoliquidation-sous-traitance", "Autoliquidation en sous-traitance"], ""],
    ["J'ai lu la page de chaque cas de chantier que je pratique (acompte, situation de travaux, retenue de garantie, avoir) et je sais l'écrire sur une facture.", "exig", ["cas-de-chantier", "Tous les cas de chantier"], ""]
  ]],
  ["Garder et suivre", [
    ["Je sais où mes factures sont conservées (10 ans : Code de commerce, art. L123-22 ; 6 ans pour les documents fiscaux : LPF, art. L102 B), comment les exporter, et j'ai une sauvegarde à moi.", "toutSavoir", ["archivage", "Archivage des factures"], ""],
    ["J'ai noté dans mon agenda de relire la page « Je découvre la facturation électronique » (impots.gouv.fr) avant l'été 2027, pour vérifier que les dates n'ont pas changé.", "decouvre", ["report-suspension-moratoire", "Report ou suspension : où en est-on ?"], "Au 10 décembre 2026, le calendrier officiel n'a pas changé."]
  ]]
];
export const NB_CASES = CASES.reduce((n, g) => n + g[1].length, 0);
const casesHtml = CASES.map(([titre, items]) => `<h2>${titre}</h2><ul class="cases">${items.map(([t, k, [h, ht], note]) => `<li><label><input type="checkbox"> <span>${t}</span></label><p class="src">Source : <a href="${SRC[k].url}" rel="noopener">${SRC[k].label}</a> · Détail : <a href="{{ROOT}}${h}/">${ht}</a>${note ? " · " + note : ""}</p></li>`).join("")}</ul>`).join("");

const FAQ_CL = [
  ["Je n'émets aucune facture : dois-je cocher quelque chose ?", "Oui, les trois premières cases. La réception des factures électroniques est obligatoire depuis le 1er septembre 2026 pour toutes les entreprises, y compris celles qui n'émettent aucune facture (DGFiP)."],
  ["Je suis micro-entrepreneur en franchise de TVA : suis-je concerné ?", "Oui. La DGFiP écrit que les entreprises en franchise en base de TVA, les indépendants et les micro-entrepreneurs sont concernés, quel que soit leur chiffre d'affaires."],
  ["Que risque-t-on si on ne fait rien ?", "Les montants de la loi de finances pour 2026 : 50 € par facture non émise sous forme électronique (plafond de 15 000 € par année civile), 500 € par transmission de données manquante (même plafond), et, pour une plateforme de réception non désignée, une mise en demeure de 3 mois puis 500 €, puis 1 000 € tous les trois mois tant que ce n'est pas régularisé."],
  ["Les dates peuvent-elles encore changer ?", "Au 10 décembre 2026, le calendrier officiel est inchangé. Des amendements de report ont été votés puis annulés ou rejetés, et le budget 2027 n'est pas encore définitivement adopté. Seules la loi publiée et les pages de la DGFiP font foi : la page « Report ou suspension » suit le sujet."]
];

// ---------- 2. Devis ----------
const FAQ_DEVIS = [
  ["Un devis est-il gratuit ?", "En principe oui, mais rien n'interdit un devis payant, par exemple en cas de déplacement ou d'étude approfondie, à condition d'informer le client du prix avant (DGCCRF). Vous pouvez proposer de déduire ce prix des travaux s'ils vous sont confiés."],
  ["Quelle durée de validité mettre sur un devis ?", "La loi demande d'indiquer la durée de validité de l'offre, mais les sources consultées ne fixent pas de durée : c'est vous qui la choisissez et qui l'écrivez."],
  ["Le devis m'engage-t-il ?", "Oui. Selon la DGCCRF, le devis est une offre de contrat : il engage fermement l'entreprise sur l'étendue des travaux, leur coût et les délais. Le client, lui, n'est engagé qu'à partir du moment où il accepte."],
  ["Et si des travaux en plus apparaissent en cours de chantier ?", "Les sources consultées ne détaillent pas ce cas. Par prudence, faites un nouveau devis ou un avenant signé avant d'exécuter les travaux en plus."]
];
const devis = mk({
  slug: "devis-btp-mentions-obligatoires", title: "Devis BTP : mentions obligatoires et modèle à copier",
  desc: "Les mentions d'un devis de travaux pour un client particulier (DGCCRF), un exemple chiffré et un modèle à copier. Dépannage, réparation, entretien.",
  faqs: FAQ_DEVIS,
  body: () => `
<h1>Devis BTP : les mentions obligatoires, avec un modèle à copier</h1>
${rep(`<p><strong>Un devis de travaux doit être détaillé, daté et signé par l'entreprise, et indiquer la durée de validité de l'offre.</strong> Pour les dépannages, réparations et entretiens dans le bâtiment, la liste des mentions est fixée par la DGCCRF et par un arrêté du 24 janvier 2017. Une fois accepté, le devis engage les deux parties.</p><p class="date-maj">Cette page concerne les clients particuliers (les « consommateurs »).</p>`)}
<p>Un client vous appelle : « Combien pour reprendre ma salle de bain ? » Votre devis sera la première chose qu'il lira, et la première pièce qu'on sortira en cas de désaccord. Voici ce qu'il doit contenir.</p>

<h2>Quand le devis est-il obligatoire ?</h2>
<ul>
<li><strong>Dépannage, réparation, entretien</strong> (maçonnerie, couverture, plomberie, électricité, peinture, menuiserie, isolation, plâtrerie et les autres métiers de la liste officielle), contrat conclu dans votre établissement : un devis détaillé avant les travaux est obligatoire (DGCCRF).</li>
<li><strong>Les autres prestations</strong> conclues dans votre établissement : un devis suffisamment détaillé à la demande du client, quand le prix ne peut pas être fixé à l'avance.</li>
<li><strong>Contrat conclu à distance ou hors établissement</strong> (par exemple chez le client) : vous n'êtes pas tenu de remettre ce devis détaillé, mais vous devez donner par écrit, avant la conclusion du contrat, les informations de l'article L221-5 du Code de la consommation.</li>
</ul>
<p>En pratique, faire un devis écrit dans tous les cas est la meilleure preuve pour vous comme pour le client.</p>

<h2>Les mentions du devis (réparation, dépannage, entretien)</h2>
<table><thead><tr><th>À écrire</th><th>Précision</th></tr></thead><tbody>
<tr><td>La date</td><td>Date de rédaction du devis</td></tr>
<tr><td>Votre nom et votre adresse</td><td>Nom de l'entreprise et adresse</td></tr>
<tr><td>Le nom du client</td><td></td></tr>
<tr><td>Le lieu d'exécution</td><td>L'adresse du chantier</td></tr>
<tr><td>La nature des travaux</td><td>Ce qui sera réellement fait</td></tr>
<tr><td>La durée de validité de l'offre</td><td>À vous de la fixer</td></tr>
<tr><td>Le décompte détaillé de chaque prestation</td><td>En quantité et en prix unitaire</td></tr>
<tr><td>Le prix de la main-d'œuvre</td><td>Taux horaire TTC et modalités de décompte du temps estimé (arrêté du 24 janvier 2017)</td></tr>
<tr><td>Les frais de déplacement</td><td>S'il y en a</td></tr>
<tr><td>La somme globale à payer</td><td>HT et TTC, avec le taux de TVA</td></tr>
<tr><td>Le caractère payant ou gratuit du devis</td><td>Et son prix s'il est payant</td></tr>
</tbody></table>
<p>La DGCCRF précise aussi que le devis doit être <strong>daté et signé par le professionnel</strong>.</p>

<h2>Les mentions à ajouter selon votre situation</h2>
<table><thead><tr><th>Votre situation</th><th>Ce qu'il faut ajouter</th><th>Le guide</th></tr></thead><tbody>
<tr><td>Vous êtes soumis à la garantie décennale</td><td>L'attestation d'assurance, jointe aux devis et aux factures (Code des assurances, art. L243-2)</td><td><a href="{{ROOT}}assurance-decennale-micro-entrepreneur/">Assurance décennale</a></td></tr>
<tr><td>Travaux dans un logement de plus de 2 ans, à 10 % ou 5,5 %</td><td>La mention par laquelle le client certifie que les conditions du taux réduit sont remplies, sur le devis ou la facture</td><td><a href="{{ROOT}}tva-10-5-5-travaux-mention-devis/">TVA 10 % ou 5,5 %</a></td></tr>
</tbody></table>

<h2>Exemple chiffré (illustratif)</h2>
<div class="info"><p>Réparation d'une fuite, dans un logement de plus de 2 ans : main-d'œuvre 2 h × 55 € = 110 € ; fournitures 38 € ; déplacement 30 €. <strong>Total HT : 178,00 €</strong>. TVA à 10 % : 17,80 €. <strong>Total TTC : 195,80 €</strong>. Les prix et le taux horaire sont inventés pour l'exemple ; le taux de 10 % suppose que les conditions de la page TVA sont remplies.</p></div>

<h2>Modèle à copier</h2>
<pre class="modele">DEVIS n° [numéro] — établi le [date] — valable jusqu'au [date]
[Nom de l'entreprise], [adresse], [SIRET]
Client : [nom], chantier : [adresse du chantier]
Travaux : [description précise]
1. [Prestation] : [quantité] × [prix unitaire] = [montant]
2. [Fournitures] : [quantité] × [prix unitaire] = [montant]
Main-d'œuvre : [heures] h × [taux horaire TTC]
Déplacement : [montant]
Total HT : [montant]   TVA [taux] % : [montant]   Total TTC : [montant]
Devis gratuit [ou : devis payant, [prix], déduit si les travaux nous sont confiés]
Assurance : attestation jointe
Date et signature de l'entreprise :        Bon pour accord, date et signature du client :</pre>
<p class="date-maj">Modèle de présentation : à adapter à votre métier. Il reprend les mentions listées plus haut.</p>

<h2>Devis payant ou gratuit, et engagement</h2>
<p>Le devis est en principe gratuit. S'il est payant, prévenez le client du prix avant de le faire. Une fois accepté, il vous engage « très précisément » sur l'étendue des travaux, le coût et les délais (DGCCRF) : relisez-le comme si c'était déjà le contrat.</p>
${nsp("Elles ne donnent pas de modèle officiel complet pour tous les travaux du bâtiment, ni de durée de validité imposée. Les mentions ci-dessus sont celles que la DGCCRF et l'arrêté de 2017 listent pour les dépannages, réparations et entretiens ; pour un gros chantier, demandez à votre comptable ou à votre assureur de relire votre modèle.")}
${faqHtml(FAQ_DEVIS)}
${suite(["devis-bon-de-commande-facture", "Devis, bon de commande, facture : lesquels sont concernés par la facture électronique ?"], ["facture-acompte", "Facture d'acompte sur un chantier"], ["checklist-septembre-2027", "La check-list gratuite « Prêt pour septembre 2027 ? »"])}
${sources("dgccrfDevis", "arrete2017", "l2432", "tvaTravaux")}`
});

// ---------- 3. TVA réduite ----------
const FAQ_TVA = [
  ["Faut-il encore faire signer le formulaire 1300-SD ou 1301-SD ?", "Non. L'administration indique que ces attestations sont remplacées par l'obligation, pour le client, de certifier sur le devis ou la facture que les conditions du taux réduit sont remplies (impots.gouv.fr, page du formulaire 1301-SD)."],
  ["Mon client achète les matériaux lui-même : quel taux ?", "Les matériaux qu'il achète directement restent à 20 %. Seule votre prestation de pose peut bénéficier du taux réduit (impots.gouv.fr)."],
  ["Je pose une chaudière gaz ou fioul : 10 % ou 20 % ?", "20 % pour la fourniture et l'installation, depuis le 1er mars 2025. L'entretien et la maintenance de ces chaudières restent à 10 % (impots.gouv.fr)."],
  ["Le logement a moins de deux ans : puis-je appliquer 10 % ?", "Non. Les taux réduits sont réservés aux logements achevés depuis plus de deux ans (impots.gouv.fr)."],
  ["Mon client doit-il garder le devis ou la facture ?", "Oui. Le site economie.gouv.fr indique qu'il doit conserver une copie du devis ou des factures jusqu'au 31 décembre de la cinquième année suivant la réalisation des travaux ou l'émission des factures, selon le type de travaux. Dites-le-lui."]
];
const tva = mk({
  slug: "tva-10-5-5-travaux-mention-devis", title: "TVA 10 % ou 5,5 % sur travaux : la mention qui remplace l'attestation",
  desc: "Depuis le 1er mars 2025, une mention du client sur le devis ou la facture remplace l'attestation de TVA réduite. Conditions, exemples chiffrés, modèle.",
  faqs: FAQ_TVA,
  body: () => `
<h1>TVA à 10 % ou 5,5 % sur des travaux : la mention qui remplace l'attestation</h1>
${rep(`<p><strong>Depuis le 1er mars 2025, plus d'attestation à faire signer : une mention du client sur le devis ou la facture suffit</strong> pour appliquer 10 % ou 5,5 % (impots.gouv.fr). Il faut un logement d'habitation achevé depuis plus de deux ans, et des travaux qui ne produisent pas un immeuble neuf.</p>`)}
<p>Votre client vous demande : « Vous me facturez à 10 % ? » Avant, il fallait lui faire signer le formulaire 1300-SD ou 1301-SD. Ce n'est plus le cas : voici ce qui le remplace.</p>

<h2>Quel taux pour quels travaux ?</h2>
<table><thead><tr><th>Taux</th><th>Travaux</th></tr></thead><tbody>
<tr><td><strong>10 %</strong></td><td>Travaux d'amélioration, de transformation, d'aménagement et d'entretien dans un logement : main-d'œuvre, matières et fournitures indispensables aux travaux (ciment, carrelage, peinture, tuyaux, fils électriques…), équipements de cuisine, de salle de bains et de rangement qui s'incorporent au bâti, portes et fenêtres, équipements de chauffage (sauf les chaudières ci-dessous).</td></tr>
<tr><td><strong>5,5 %</strong></td><td>Rénovation énergétique : isolation thermique des parois opaques ou vitrées, équipements de chauffage et d'eau chaude sanitaire utilisant une énergie renouvelable, ventilation, régulation de chauffage… sous réserve des critères techniques et de performance fixés par arrêté.</td></tr>
<tr><td><strong>20 %</strong></td><td>Les autres cas : locaux qui ne sont pas des logements, matériaux achetés directement par le client, fourniture et installation de chaudières gaz ou fioul (depuis le 1er mars 2025), travaux qui produisent un immeuble neuf.</td></tr>
</tbody></table>

<h2>Les conditions, une par une</h2>
<ul>
<li><strong>Un logement d'habitation</strong>, que le client soit propriétaire, locataire ou occupant à titre gratuit, résidence principale ou secondaire.</li>
<li><strong>Achevé depuis plus de deux ans</strong> à la date de début des travaux.</li>
<li><strong>Des travaux facturés par votre entreprise</strong> : prestations de pose, d'installation, d'adaptation ou d'entretien.</li>
<li><strong>Pas d'immeuble neuf</strong> : le taux réduit est exclu pour les travaux qui, par leur nature ou leur ampleur, produisent un immeuble neuf. L'administration cite : surélévation ou addition de construction ; plus de la moitié du gros œuvre remis à l'état neuf ; plus des deux tiers de chaque élément de second œuvre remis à neuf ; augmentation de la surface de plancher de plus de 10 %. Cette limite s'apprécie sur l'ensemble des travaux réalisés sur deux ans.</li>
<li><strong>La mention du client</strong> sur le devis ou la facture (ci-dessous).</li>
</ul>

<h2>La mention du client : où et comment</h2>
<p>Le client certifie, sur le devis ou sur la facture, que les travaux remplissent les conditions du taux réduit (10 % ou 5,5 %). C'est lui qui certifie : prévoyez une ligne à lui faire dater et signer.</p>
<pre class="modele">Le client certifie que les travaux portent sur un local à usage d'habitation achevé depuis plus de deux ans, qu'ils ne concourent pas à la production d'un immeuble neuf, et que les conditions d'application du taux réduit de TVA de [10 % / 5,5 %] sont remplies.
Date et signature du client :</pre>
<p class="date-maj">Exemple de rédaction : les pages officielles consultées ne donnent pas de formule type. Faites-la valider par votre comptable.</p>

<h2>Exemples chiffrés (illustratifs)</h2>
<div class="info">
<p><strong>Rénovation d'une salle de bain dans une maison de 15 ans</strong> : 12 000 € HT. À 10 % : TVA 1 200 €, <strong>total TTC 13 200 €</strong>. À 20 % : TVA 2 400 €, total TTC 14 400 €. L'écart pour le client : 1 200 €.</p>
<p><strong>Isolation thermique de combles</strong> (si les critères techniques sont respectés) : 4 000 € HT. À 5,5 % : TVA 220 €, <strong>total TTC 4 220 €</strong>.</p>
</div>
<p>Photovoltaïque : l'installation de panneaux ne relève plus du taux de 10 %. Un taux de 5,5 % existe pour les installations d'au plus 9 kilowatts-crête qui répondent aux critères de l'arrêté du 8 septembre 2025, à compter du 1er octobre 2025 (BOFiP).</p>
<p>Guadeloupe, Martinique et Réunion : d'autres taux s'appliquent (2,1 % pour les travaux éligibles d'après economie.gouv.fr). Cette page traite de la France métropolitaine.</p>
${nsp("Elles ne détaillent pas ce qui se passe si le client certifie à tort, ni la formule exacte à écrire. En cas de doute sur un chantier à la limite du « neuf », demandez avant de facturer au service des impôts des entreprises ou à votre comptable. Si vous êtes en franchise en base de TVA, vous ne facturez pas de TVA : cette page ne change pas votre facture.")}
${faqHtml(FAQ_TVA)}
${suite(["devis-btp-mentions-obligatoires", "Devis BTP : mentions obligatoires et modèle"], ["situation-de-travaux", "Situation de travaux : TVA et facturation"], ["checklist-septembre-2027", "La check-list gratuite « Prêt pour septembre 2027 ? »"])}
${sources("tvaTravaux", "ecoTva", "f1301", "bofipTva")}`
});

// ---------- 4. Délais de paiement ----------
const FAQ_DELAIS = [
  ["Quel est le délai de paiement si rien n'est écrit ?", "Trente jours après l'exécution de la prestation (délai supplétif, article L441-10 du Code de commerce)."],
  ["Le client doit-il être relancé avant que les pénalités courent ?", "Non. Les pénalités de retard sont exigibles sans qu'un rappel soit nécessaire, dès le jour suivant la date de règlement portée sur la facture (DGCCRF)."],
  ["Puis-je réclamer 40 € à un client particulier ?", "L'indemnité forfaitaire de 40 € ne peut être réclamée qu'à un client professionnel (Service-Public Entreprendre, fiche « Mentions obligatoires sur une facture »)."],
  ["Les frais de recouvrement réels sont plus élevés que 40 € : que faire ?", "Le Code de commerce prévoit que le créancier peut demander une indemnisation complémentaire, sur justification (article L441-10)."],
  ["Faut-il un avocat pour une injonction de payer ?", "Pour faire la demande, non : le créancier peut la faire lui-même (Justice.fr). Si le débiteur fait opposition, un avocat est obligatoire dans certains cas, pour les créances de plus de 10 000 €."]
];
const delais = mk({
  slug: "delais-de-paiement-penalites-retard", title: "Délai de paiement et pénalités de retard : guide pour artisans",
  desc: "Délai légal de paiement, pénalités de retard, indemnité de 40 €, relance et injonction de payer : ce que la loi prévoit quand un client paie en retard.",
  faqs: FAQ_DELAIS,
  body: () => `
<h1>Client qui paie en retard : délai légal, pénalités et indemnité de 40 €</h1>
${rep(`<p><strong>Entre professionnels, le délai convenu ne peut pas dépasser 60 jours après l'émission de la facture</strong> (ou 45 jours fin de mois si le contrat le prévoit). Sans délai écrit, c'est 30 jours après l'exécution de la prestation. En cas de retard, des pénalités et une indemnité de 40 € sont dues, sans rappel (Code de commerce, L441-10 ; DGCCRF).</p><p class="date-maj">Cette page concerne surtout les clients professionnels (entreprise, syndic, promoteur…). Pour un client particulier, voir plus bas.</p>`)}
<p>Vous avez terminé le chantier, envoyé la facture, et le virement n'arrive pas. Voici ce que la loi vous donne, dans l'ordre.</p>

<h2>Les délais autorisés</h2>
<table><thead><tr><th>Situation</th><th>Délai maximal</th></tr></thead><tbody>
<tr><td>Rien n'est écrit sur la facture ou dans les conditions de vente</td><td>30 jours après l'exécution de la prestation</td></tr>
<tr><td>Un délai est convenu</td><td>60 jours après la date d'émission de la facture</td></tr>
<tr><td>Dérogation écrite dans le contrat</td><td>45 jours fin de mois après l'émission de la facture, sans abus manifeste envers le créancier</td></tr>
</tbody></table>
<div class="info"><p><strong>Exemple.</strong> Facture émise le 1er octobre. Délai à 60 jours : au plus tard le 30 novembre. Délai à 45 jours fin de mois : le 30 novembre ou le 15 décembre, selon la méthode de décompte (la DGCCRF admet deux façons de compter).</p></div>
<p>Un client qui dépasse ces plafonds s'expose à une amende administrative pouvant aller jusqu'à 75 000 € pour une personne physique et 2 millions d'euros pour une personne morale (DGCCRF).</p>

<h2>Ce qui est dû en cas de retard</h2>
<ul>
<li><strong>Des pénalités de retard</strong>, dès le lendemain de la date de règlement portée sur la facture, sans rappel. Le taux peut être fixé dans vos conditions, mais pas en dessous de 3 fois le taux d'intérêt légal. S'il n'est pas fixé, c'est le taux de la BCE (opération de refinancement la plus récente) plus 10 points.</li>
<li><strong>Une indemnité forfaitaire de 40 €</strong> pour frais de recouvrement (article D441-5 du Code de commerce), pour un client professionnel. Sa mention, ainsi que celle du taux des pénalités, doit figurer sur vos factures et conditions de vente.</li>
</ul>
<div class="info"><p><strong>Exemple chiffré (taux inventé).</strong> Facture de 6 000 € TTC, échéance au 10 septembre, payée le 25 octobre : 45 jours de retard. Avec des pénalités à 15 % par an : 6 000 € × 15 % × 45 ÷ 365 = <strong>110,96 €</strong>, plus 40 € d'indemnité = <strong>150,96 €</strong> en plus du principal. Le taux de 15 % est seulement un exemple : fixez le vôtre dans vos conditions, au moins égal à 3 fois le taux d'intérêt légal.</p></div>

<h2>La phrase à copier sur vos factures et devis</h2>
<pre class="modele">Conditions de règlement : paiement à [30] jours à compter de la date d'émission de la facture.
En cas de retard de paiement, des pénalités sont exigibles dès le lendemain de la date d'échéance, au taux de [taux choisi, jamais inférieur à 3 fois le taux d'intérêt légal ; à défaut, taux directeur de la BCE majoré de 10 points], sans rappel nécessaire.
Indemnité forfaitaire pour frais de recouvrement due à un client professionnel en cas de retard : 40 €.</pre>

<h2>Facture impayée : les étapes</h2>
<ol>
<li><strong>Relance simple</strong> (appel, puis e-mail) dès le lendemain de l'échéance. C'est un conseil pratique : la loi n'impose pas de rappel pour que les pénalités courent.</li>
<li><strong>Lettre recommandée avec avis de réception</strong> : rappelez la facture, le montant, les pénalités et l'indemnité, et fixez un délai pour payer. Gardez-en la preuve : c'est un conseil de bon sens, utile si le dossier va plus loin.</li>
<li><strong>Si le client ne paie toujours pas</strong>, deux voies existent (Justice.fr) :
<ul>
<li>la <strong>procédure simplifiée de recouvrement</strong> par un commissaire de justice, si la dette ne dépasse pas 5 000 € ;</li>
<li>la <strong>requête en injonction de payer</strong> : pas de limite de montant, mais la créance doit être certaine, d'un montant déterminé et échue. La requête est gratuite dans le cas général, avec 33,47 € de frais de greffe pour une créance commerciale hors Alsace-Moselle. L'ordonnance doit ensuite être signifiée par un commissaire de justice, dans un délai de 3 mois pour les ordonnances rendues depuis le 1er septembre 2026 (décret du 16 février 2026), et le débiteur dispose d'un mois pour faire opposition.</li>
</ul></li>
</ol>
<p>Le tribunal et le formulaire dépendent de la nature de la dette : tribunal de commerce pour une dette commerciale, tribunal judiciaire pour les autres créances. En cas de doute, demandez à votre chambre de métiers ou à un commissaire de justice.</p>

<h2>Et si mon client est un particulier ?</h2>
<p>L'indemnité de 40 € ne peut être demandée qu'à un client professionnel. Pour un particulier, le devis signé et vos conditions de vente sont votre base : la procédure d'injonction de payer reste possible (Justice.fr). Voir aussi <a href="{{ROOT}}client-particulier/">client particulier</a>.</p>
${nsp("Elles ne détaillent pas le taux de pénalité applicable à un client particulier, ni la manière dont s'appliquent ces délais aux situations de travaux ou à la retenue de garantie. Pour une retenue de garantie de 5 %, voir la page dédiée ; pour un gros litige, demandez conseil.")}
${faqHtml(FAQ_DELAIS)}
${suite(["retenue-de-garantie", "Retenue de garantie : la règle des 5 %"], ["situation-de-travaux", "Situation de travaux"], ["checklist-septembre-2027", "La check-list gratuite « Prêt pour septembre 2027 ? »"])}
${sources("delaisEco", "l44110", "justiceInj", "mentions")}`
});

// ---------- 5. Décennale ----------
const FAQ_DEC = [
  ["Puis-je commencer un chantier avant d'avoir mon attestation ?", "La loi demande de justifier d'un contrat d'assurance à l'ouverture de tout chantier (Code des assurances, L241-1). Souscrivez avant de signer."],
  ["Dois-je joindre l'attestation à chaque devis et chaque facture ?", "Oui : les justifications prennent la forme d'attestations d'assurance jointes aux devis et factures des professionnels assurés (Code des assurances, L243-2)."],
  ["Combien coûte une assurance décennale ?", "Nous ne donnons pas de chiffre : aucune source officielle ne fixe de tarif, et il dépend du métier et du chiffre d'affaires. Demandez plusieurs devis à des assureurs."],
  ["Décennale ou responsabilité civile professionnelle : quelle différence ?", "La décennale couvre la responsabilité décennale des constructeurs (articles 1792 et suivants du Code civil). L'article L132-1 du Code de l'artisanat impose, de son côté, de mentionner sur devis et factures l'assurance professionnelle obligatoire ; d'après son texte, il écarte les personnes visées par les articles L241-1 et L241-2 du Code des assurances, pour lesquelles c'est l'attestation d'assurance qui s'applique. Relisez l'article sur Légifrance."]
];
const dec = mk({
  slug: "assurance-decennale-micro-entrepreneur", title: "Assurance décennale pour micro-entrepreneur du bâtiment",
  desc: "Oui, le micro-entrepreneur du bâtiment est concerné par l'assurance décennale. Ce que dit le Code des assurances, l'attestation à joindre aux devis, la sanction.",
  faqs: FAQ_DEC,
  body: () => `
<h1>Assurance décennale pour un micro-entrepreneur du bâtiment : ce que dit la loi</h1>
${rep(`<p><strong>La loi vise « toute personne physique ou morale » dont la responsabilité décennale peut être engagée</strong> (Code des assurances, article L241-1). Le texte ne prévoit pas d'exception pour le régime micro-entrepreneur. Le contrat doit être souscrit et justifié à l'ouverture de tout chantier, et l'attestation d'assurance est jointe aux devis et aux factures.</p>`)}
<p>Vous démarrez en micro-entreprise. Avant de signer, un client vous demande : « Vous avez votre attestation décennale ? » Voici ce que dit la loi, point par point.</p>

<h2>Ce que prévoit le Code des assurances</h2>
<ul>
<li><strong>Qui</strong> : toute personne physique ou morale dont la responsabilité décennale peut être engagée sur le fondement des articles 1792 et suivants du Code civil doit être couverte par une assurance (L241-1).</li>
<li><strong>Quand</strong> : à l'ouverture de tout chantier, elle doit justifier qu'elle a souscrit un contrat la couvrant pour cette responsabilité. Un candidat à un marché public doit aussi pouvoir le justifier (L241-1).</li>
<li><strong>Combien de temps</strong> : tout contrat souscrit est réputé comporter une clause qui maintient la garantie pour la durée de la responsabilité décennale (L241-1).</li>
<li><strong>Comment le prouver</strong> : par une attestation d'assurance jointe aux devis et aux factures (L243-2). Un arrêté du 5 janvier 2016 en fixe le modèle : mention « Attestation d'assurance » et « Assurance de responsabilité décennale obligatoire » en position centrale, signature d'un assureur autorisé en France ou de son mandataire.</li>
<li><strong>Sanction</strong> : six mois d'emprisonnement et 75 000 € d'amende, ou l'une de ces deux peines seulement (L243-3). Ce sont des maximums, fixés par le juge. L'exception de cet article concerne la personne physique qui construit un logement pour l'occuper elle-même ou le faire occuper par sa famille proche.</li>
</ul>

<h2>Exemple concret</h2>
<div class="info"><p>Vous signez un devis de 4 500 € HT pour refaire des cloisons. Avant l'ouverture du chantier, vous avez votre contrat, et vous joignez l'attestation au devis puis à la facture. Sans contrat, c'est cette infraction que vise l'article L243-3 : jusqu'à 75 000 € d'amende, soit plus de seize fois le montant du chantier.</p></div>

<h2>Check-list avant le premier chantier</h2>
<ul class="cases">
<li><label><input type="checkbox"> <span>J'ai demandé un contrat de décennale à un assureur, en lui décrivant précisément mes travaux.</span></label></li>
<li><label><input type="checkbox"> <span>J'ai l'attestation d'assurance signée, au format prévu par l'arrêté du 5 janvier 2016.</span></label></li>
<li><label><input type="checkbox"> <span>Je la joins à chacun de mes devis et de mes factures.</span></label></li>
<li><label><input type="checkbox"> <span>Je vérifie avec l'assureur que mes travaux sont bien ceux qui sont couverts (conseil pratique).</span></label></li>
</ul>
<p>Ligne à copier sur un devis : <em>« Assurance de responsabilité décennale : attestation n° [numéro], [assureur], jointe au présent devis. »</em></p>
${nsp("Elles ne listent pas les métiers soumis à la décennale : cela dépend de la nature des travaux. Avant de conclure que vous n'en avez pas besoin, demandez à un assureur ou à votre chambre de métiers. Elles ne donnent pas non plus de tarif.")}
${faqHtml(FAQ_DEC)}
${suite(["devis-btp-mentions-obligatoires", "Devis BTP : mentions obligatoires et modèle"], ["micro-entrepreneur-franchise-tva", "Micro-entrepreneur : suis-je concerné par la facture électronique ?"], ["checklist-septembre-2027", "La check-list gratuite « Prêt pour septembre 2027 ? »"])}
${sources("l2411", "l2432", "arrete2016", "l2433", "l1321")}`
});

// ---------- 0. Check-list (page 38 du plan) ----------
const checklist = mk({
  slug: "checklist-septembre-2027", title: "Check-list facture électronique 2027 pour artisans, à imprimer",
  desc: "12 cases à cocher pour être prêt à la facture électronique : réception depuis le 1er septembre 2026, émission au plus tard le 1er septembre 2027. Sources officielles.",
  faqs: FAQ_CL,
  body: () => `
<h1>Prêt pour septembre 2027 ? La check-list facture électronique des artisans</h1>
${rep(`<p><strong>${NB_CASES} cases à cocher, chacune avec sa source officielle.</strong> Depuis le <strong>1er septembre 2026</strong>, toutes les entreprises doivent pouvoir <strong>recevoir</strong> des factures électroniques. Les petites et micro-entreprises, artisans compris, doivent <strong>émettre</strong> les leurs et transmettre leurs données (e-reporting) <strong>au plus tard le 1er septembre 2027</strong>, via une plateforme agréée (impots.gouv.fr, DGFiP).</p>`)}
<p>Exemple imaginé : un fournisseur de matériaux vous écrit « nos factures partent désormais en format électronique : sur quelle plateforme voulez-vous les recevoir ? » Si vous ne savez pas quoi répondre, cette page est faite pour vous. Elle est gratuite, sans publicité, sans formulaire.</p>
<p>Rien n'est enregistré : vos cases se décochent si vous fermez la page. Imprimez-la pour garder vos coches.</p>
<p><button class="bouton" type="button" onclick="window.print()">Imprimer la check-list</button></p>
${casesHtml}
<p>Les ${NB_CASES} cases cochées ? Vous avez fait le tour de ce que la DGFiP demande aux petites entreprises. Sinon, le test de deux minutes vous dit par où commencer : <a class="bouton" href="{{ROOT}}suis-je-pret/">Faire le test « Suis-je prêt ? »</a></p>
${faqHtml(FAQ_CL)}
<h2>À lire ensuite (gratuit)</h2>
<ul>
<li><a href="{{ROOT}}calendrier-facture-electronique/">Le calendrier officiel, avec les dates</a></li>
<li><a href="{{ROOT}}sanctions-amendes/">Amendes et sanctions</a></li>
<li><a href="{{ROOT}}cas-de-chantier/">Tous les cas de chantier</a></li>
</ul>
${sources("decouvre", "faq", "micro", "fiche4", "fiche6", "liste", "sanctions")}`
});

export const pagesD = [checklist, devis, tva, delais, dec];
