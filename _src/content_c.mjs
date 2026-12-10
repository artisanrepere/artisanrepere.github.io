// Accueil, hub « cas de chantier », page du service « Visible dans les IA », contact, à propos.
// Le service est affiché seulement si cfg.servicePage === true (voir README : à activer à l'ouverture de la micro-entreprise).
import { SRC, sources } from "./pages.mjs";
import { pagesA } from "./content_a.mjs";
import { pagesB } from "./content_b.mjs";
import { pagesD } from "./content_d.mjs";

const svc = (cfg, html) => (cfg.servicePage ? html : "");
const li = (p) => `<li><a href="{{ROOT}}${p.slug}/">${p.title}</a><p>${p.desc}</p></li>`;
const mail = (cfg, subject) => cfg.editor && cfg.editor.email
  ? `<a class="bouton" href="mailto:${cfg.editor.email}?subject=${encodeURIComponent(subject)}">Écrire pour demander le mini-audit</a>`
  : `<span class="alerte">(adresse de contact à renseigner dans site.config.json avant publication)</span>`;

const EXT = {
  eight: ["8ight.ai : « How AI assistants recommend local businesses » (étude de 1 630 réponses, données principalement américaines, éditeur d'outils)", "https://8ight.ai/research/how-ai-recommends-local-businesses/"],
  velotro: ["Velotro : « Do Google Reviews Decide Which Businesses AI Recommends? » (626 réponses, éditeur d'outils)", "https://velotro.com/local-seo-research-study-ai-recommendations/"],
  houston: ["Marketing & AI : « Houston AI Citation Study » (octobre 2026, étude locale à Houston)", "https://marketingandai.com/research/houston-ai-citation-study/"]
};
const extSources = (...ks) => `<section class="sources" aria-labelledby="src"><h2 id="src">Sources</h2><ul>${ks.map((k) => `<li><a href="${EXT[k][1]}" rel="noopener">${EXT[k][0]}</a></li>`).join("")}</ul><p class="date-maj">Page vérifiée le {{DATE_FR}}. Ces études sont publiées par des éditeurs d'outils, pas par des organismes indépendants.</p></section>`;

export const pagesC = [
{
  slug: "", lastmod: "2026-12-10", nav: null, title: "Guide de facturation pour artisans : cas de chantier et facture électronique",
  desc: "Acompte, situation de travaux, retenue de garantie, autoliquidation, avoir, client particulier : des réponses courtes, datées et sourcées pour les artisans du bâtiment.",
  body: (cfg) => `
<section class="hero">
<h1>Le guide de facturation des artisans du bâtiment : cas de chantier et facture électronique</h1>
<div class="reponse">
<p><strong>En bref (source : DGFiP).</strong> Depuis le <strong>1er septembre 2026</strong>, toute entreprise doit pouvoir <strong>recevoir</strong> des factures électroniques. Les micro et petites entreprises doivent <strong>émettre</strong> les leurs et transmettre leurs données (e-reporting) <strong>au plus tard le 1er septembre 2027</strong>, via une plateforme agréée.</p>
<p>Les micro-entrepreneurs sont concernés, avec ou sans TVA.</p>
</div>
<p style="margin-top:1.2rem"><a class="bouton" href="{{ROOT}}cas-de-chantier/">Voir les cas de chantier</a> &nbsp; <a href="{{ROOT}}suis-je-pret/">Suis-je prêt pour septembre 2027 ? (2 minutes)</a></p>
</section>

<h2>Votre situation sur un chantier</h2>
<ul class="cartes">
<li><a href="{{ROOT}}facture-acompte/">Facture d'acompte</a><p>TVA, mentions, e-reporting du paiement.</p></li>
<li><a href="{{ROOT}}situation-de-travaux/">Situation de travaux</a><p>Taux de TVA, exigibilité, ce que la documentation ne détaille pas.</p></li>
<li><a href="{{ROOT}}retenue-de-garantie/">Retenue de garantie</a><p>Les 5 % de la loi de 1971 et la facturation.</p></li>
<li><a href="{{ROOT}}autoliquidation-sous-traitance/">Autoliquidation en sous-traitance</a><p>Facture hors TVA, mention, déclaration.</p></li>
<li><a href="{{ROOT}}avoir-facture-rectificative/">Avoir ou facture rectificative</a><p>Corriger ou annuler, selon le moment.</p></li>
<li><a href="{{ROOT}}client-particulier/">Client particulier</a><p>Pas de facture électronique, mais de l'e-reporting.</p></li>
</ul>
<p><a href="{{ROOT}}cas-de-chantier/">Tous les cas de chantier</a> · <a href="{{ROOT}}calendrier-facture-electronique/">le calendrier officiel</a> · <a href="{{ROOT}}micro-entrepreneur-franchise-tva/">micro-entrepreneur : suis-je concerné ?</a></p>

<div class="alerte"><strong>Au 8 décembre 2026 :</strong> le calendrier officiel n'a pas changé. Des amendements de suspension ont été votés puis annulés ou rejetés ; le budget 2027 n'est pas encore définitivement adopté. <a href="{{ROOT}}report-suspension-moratoire/">Le détail, daté et sourcé.</a></div>

${svc(cfg, `<h2>Être trouvé par vos clients</h2>
<p>Le même public d'artisans se pose une autre question : « mes clients me trouvent-ils sur Google et dans les assistants IA ? » <a href="{{ROOT}}visible-dans-les-ia/">Un mini-audit gratuit est proposé ici</a>. C'est un service distinct du guide.</p>`)}

<h2>Nouveaux guides gratuits</h2>
<ul class="cartes">${pagesD.map(li).join("")}</ul>

<h2>Notre engagement</h2>
<ul>
<li>Chaque date et chaque règle renvoie à une page officielle (impots.gouv.fr, DGFiP, Service-Public).</li>
<li>Pas de classement ni de comparatif de marques, pas de lien d'affiliation, pas de publicité.</li>
<li>Pas de cookies, pas de statistiques de visite, pas de formulaire : rien n'est collecté sur vous.</li>
<li>Quand la documentation officielle ne tranche pas, nous l'écrivons.</li>
</ul>
<p>Ce site est indépendant : il n'est ni l'administration, ni un conseil juridique ou comptable. <a href="{{ROOT}}a-propos/">Notre méthode</a>.</p>
${sources("decouvre", "micro", "faq")}`
},

{
  slug: "cas-de-chantier", lastmod: "2026-12-10", nav: "Cas de chantier", title: "Cas de chantier : acompte, situation, retenue de garantie, autoliquidation, avoir",
  desc: "Toutes les situations de facturation d'un artisan du bâtiment, avec la règle, la source officielle et ce que la documentation ne détaille pas.",
  body: () => `
<h1>Cas de chantier : la règle, la source, la limite</h1>
<div class="reponse"><p>Chaque page répond à une situation précise. Elle donne la règle, renvoie à la page officielle, et dit <strong>ce que la documentation ne détaille pas</strong> au lieu de l'inventer.</p></div>
<h2>Sur un chantier</h2>
<ul class="cartes">${pagesB.slice(0, 6).map(li).join("")}</ul>
<h2>Clients, documents et plateforme</h2>
<ul class="cartes">${pagesB.slice(6).map(li).join("")}</ul>
<h2>Devis, TVA, assurance et paiement</h2>
<ul class="cartes">${pagesD.map(li).join("")}</ul>
<h2>Les bases de la réforme</h2>
<ul class="cartes">${pagesA.map(li).join("")}</ul>
<p><a href="{{ROOT}}calendrier-facture-electronique/">Calendrier</a> · <a href="{{ROOT}}suis-je-pret/">Outil « Suis-je prêt ? »</a> · <a href="{{ROOT}}artisans-batiment/">Synthèse pour les artisans du bâtiment</a></p>
${sources("decouvre", "faq", "fiches")}`
},

{
  slug: "artisans-batiment", nav: null, title: "Artisans du bâtiment et facture électronique : devis, sous-traitance, particuliers",
  desc: "Synthèse pour les artisans du bâtiment : devis, particuliers, clients professionnels, sous-traitance, avec renvoi vers les pages détaillées.",
  body: () => `
<h1>Artisans du bâtiment : la synthèse</h1>
<div class="reponse">
<p><strong>Trois choses à retenir.</strong> (1) Les devis et bons de commande ne sont pas des factures : ils restent hors du dispositif. (2) Vos clients particuliers relèvent de l'e-reporting, pas de la facture électronique. (3) Vos clients professionnels, dont les entreprises pour lesquelles vous sous-traitez, recevront des factures électroniques via leur plateforme.</p>
</div>
<h2>Le détail, cas par cas</h2>
<ul>
<li><a href="{{ROOT}}devis-bon-de-commande-facture/">Devis, bon de commande, facture : lesquels sont concernés ?</a></li>
<li><a href="{{ROOT}}client-particulier/">Client particulier : facture papier, note et e-reporting</a></li>
<li><a href="{{ROOT}}autoliquidation-sous-traitance/">Sous-traitance et autoliquidation</a></li>
<li><a href="{{ROOT}}facture-acompte/">Acompte</a>, <a href="{{ROOT}}situation-de-travaux/">situation de travaux</a> et <a href="{{ROOT}}retenue-de-garantie/">retenue de garantie</a></li>
<li><a href="{{ROOT}}avoir-facture-rectificative/">Avoir et facture rectificative</a></li>
<li><a href="{{ROOT}}cas-de-chantier/">Tous les cas de chantier</a></li>
</ul>
<h2>Client professionnel établi en France</h2>
<p>Facture électronique obligatoire à partir du 1er septembre 2027 au plus tard pour vous. Votre client, lui, doit pouvoir recevoir des factures électroniques depuis le 1er septembre 2026. La facture comporte les mentions habituelles et quatre mentions supplémentaires : le SIREN du client, la catégorie de l'opération, l'option de paiement de la TVA sur les débits le cas échéant, et l'adresse de livraison si elle diffère de celle de facturation (FAQ 3.4). Voir <a href="{{ROOT}}mentions-obligatoires/">les mentions obligatoires</a>.</p>
<p><a class="bouton" href="{{ROOT}}suis-je-pret/">Faire le test (avec option sous-traitance)</a></p>
${sources("faq", "decouvre", "fiche7", "fiches")}`
},

{
  slug: "visible-dans-les-ia", service: true, nav: "Visible dans les IA", title: "Visible dans les IA : fiche Google, avis et assistants IA pour les artisans",
  desc: "Un service distinct du guide : améliorer ce que Google et les assistants IA disent de votre entreprise d'artisan. Mini-audit gratuit, mesure avant et après, aucun résultat promis.",
  body: (cfg) => `
<h1>Visible dans les IA : être trouvé quand un client demande</h1>
<div class="alerte"><strong>Service distinct du guide.</strong> Les pages du guide (facture électronique, cas de chantier) sont gratuites, sans publicité et ne dépendent pas de ce service. Ce service est payant ; l'éditeur du site en est le prestataire. Voir <a href="{{ROOT}}mentions-legales/">les mentions légales</a>.</div>
<div class="reponse">
<p>De plus en plus de clients demandent « un couvreur à Angers » ou « un plombier en urgence à Dijon » à Google, ChatGPT, Gemini ou Perplexity. <strong>Nous améliorons les informations publiques de votre entreprise</strong> (fiche Google, avis, coordonnées, page de votre site) <strong>et nous mesurons le résultat</strong>.</p>
</div>

<h2>Le mini-audit gratuit (1 page)</h2>
<ul>
<li>6 questions de client posées à ChatGPT, Gemini et Perplexity : êtes-vous cité ? qui l'est à votre place ? d'après quelles sources ?</li>
<li>10 points de contrôle de votre fiche Google (catégories, services, horaires, photos, avis, cohérence du téléphone et du site).</li>
<li>3 corrections que vous pouvez faire seul. Elles restent à vous, même si vous ne donnez pas suite.</li>
</ul>
<p>${mail(cfg, "Mini-audit gratuit")}</p>

<h2>Ce que comprend l'accompagnement</h2>
<ul>
<li><strong>Fiche Google</strong> : catégories, services, zone, horaires, photos de vos vrais chantiers. Nous travaillons avec un accès « gestionnaire » que vous donnez ; nous ne demandons jamais votre mot de passe.</li>
<li><strong>Avis</strong> : un lien direct, un QR code et des modèles de message que vous envoyez vous-même à vos clients. Nous n'écrivons aucun avis, nous n'en achetons pas et nous n'en faisons pas écrire contre une contrepartie.</li>
<li><strong>Cohérence</strong> : mêmes nom, téléphone, métiers et zone partout où vous apparaissez (annuaires, réseaux, site).</li>
<li><strong>Page métier + ville</strong> sur votre site, si vous le souhaitez : questions-réponses réelles, balisage structuré.</li>
<li><strong>Rapport d'une page</strong> : situation avant, situation maintenant, ce qui reste à faire.</li>
</ul>

<h2>Comment nous mesurons</h2>
<p>Un panel de 12 questions écrites comme un client, posées dans trois assistants, deux fois chacune, avant puis après. Nous comptons les fois où votre entreprise est citée et si les informations sont exactes (téléphone, ville, métier). Nous suivons aussi les vues, appels et demandes d'itinéraire de votre fiche Google, et le nombre d'avis.</p>
<p>Les réponses des assistants varient d'un essai à l'autre : <strong>une variation de moins de 10 points n'est pas présentée comme un progrès</strong>.</p>

<h2>Ce que nous ne promettons pas</h2>
<ul>
<li>Pas de classement garanti, pas de citation garantie : les assistants choisissent leurs sources.</li>
<li>Pas de nombre d'appels ou de devis promis.</li>
<li>Pas de faux avis, pas de pratique contraire aux règles de Google.</li>
</ul>

<h2>Ce que disent les études (à lire avec prudence)</h2>
<ul>
<li>Les listes d'un assistant changent quand on répète la question : 29 % de recouvrement pour ChatGPT dans l'étude de 8ight.ai.</li>
<li>Le <strong>nombre d'avis Google</strong> semble aider à entrer dans les listes ; la note compte moins (Velotro ; Marketing &amp; AI à Houston).</li>
<li>Google AI Mode s'appuie davantage sur les fiches Google ; ChatGPT davantage sur les sites (Velotro).</li>
<li><strong>Limites</strong> : études d'éditeurs d'outils, données surtout américaines, grandes villes. Elles indiquent une direction, pas ce qui vous arrivera.</li>
</ul>

<h2>Tarif</h2>
<p>Nous vous indiquons le tarif par écrit, avant tout engagement. Le mini-audit est gratuit.</p>
<p>${mail(cfg, "Mini-audit gratuit")}</p>
${extSources("eight", "velotro", "houston")}`
},

{
  slug: "contact", service: true, nav: null, title: "Contact",
  desc: "Demander le mini-audit gratuit ou signaler une erreur sur le guide.",
  body: (cfg) => `
<h1>Contact</h1>
<p>Une erreur sur une page du guide ? Une question sur le mini-audit ? Écrivez-nous. Nous n'utilisons votre adresse que pour répondre, et nous ne vous inscrivons à aucune liste.</p>
<p>${mail(cfg, "Contact depuis le site")}</p>
<p>Pour le mini-audit, indiquez votre métier, votre ville et le nom de votre entreprise. Nous ne vous demandons aucun mot de passe.</p>
<p><a href="{{ROOT}}visible-dans-les-ia/">Voir le service « Visible dans les IA »</a> · <a href="{{ROOT}}mentions-legales/">Mentions légales</a></p>`
},

{
  slug: "a-propos", nav: null, title: "À propos et méthode",
  desc: "Qui publie ce site, comment les informations sont vérifiées et comment le site est financé.",
  body: (cfg) => `
<h1>À propos et méthode</h1>
<h2>Ce que nous faisons</h2>
<p>${cfg.brand} est un guide de référence pour les artisans du bâtiment et les micro-entrepreneurs : les cas de chantier de la facturation (acompte, situation de travaux, retenue de garantie, autoliquidation, avoir, client particulier) et la facture électronique, en réponses courtes, avec les dates et règles de l'administration.</p>
<h2>Comment nous vérifions</h2>
<ul>
<li>Une affirmation de règle ou de date n'est publiée que si elle figure dans une source officielle (impots.gouv.fr, DGFiP, Service-Public, BOFiP, Légifrance). Le lien est donné sur la page.</li>
<li>La presse est signalée comme telle et ne sert que pour l'actualité (débats parlementaires).</li>
<li>Chaque page porte sa date de vérification. Quand une règle change, nous mettons la page à jour et nous modifions la date.</li>
<li>Nous écrivons « ce que la documentation officielle ne détaille pas » quand elle ne tranche pas, au lieu de l'inventer.</li>
</ul>
<h2>Indépendance et financement</h2>
<p>Le guide n'affiche aucune publicité, aucun comparatif de marques et aucun lien d'affiliation à ce jour. Si cela change, nous l'écrirons sur chaque page concernée, avec le nom du partenaire, et cela n'influencera pas nos explications des règles.</p>
${svc(cfg, `<p>L'éditeur propose aussi un <a href="{{ROOT}}visible-dans-les-ia/">service payant, « Visible dans les IA »</a>, aux mêmes artisans. Il est présenté sur une page séparée ; les explications du guide n'en dépendent pas et ne le promeuvent pas.</p>`)}
<h2>Limites</h2>
<p>Ce site ne remplace pas un conseil juridique, fiscal ou comptable. Il n'est pas affilié à l'administration. Signalez une erreur à l'adresse indiquée dans les <a href="{{ROOT}}mentions-legales/">mentions légales</a>.</p>
<h2>Données personnelles</h2>
<p>Aucun cookie, aucun outil de mesure d'audience, aucun formulaire : le site ne collecte rien. L'outil de test fonctionne entièrement dans votre navigateur.</p>`
}
];
