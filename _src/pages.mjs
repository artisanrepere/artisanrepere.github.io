// Contenu des pages. Chaque affirmation factuelle renvoie à une source officielle listée dans `sources`.
const IMP = "https://www.impots.gouv.fr";
const PDF = IMP + "/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/";
export const SRC = {
  decouvre: { label: "impots.gouv.fr : Je découvre la facturation électronique (modifié le 26/05/2026)", url: IMP + "/professionnel/je-decouvre-la-facturation-electronique" },
  change: { label: "impots.gouv.fr : La facturation électronique, qu'est-ce que ça change pour moi ? (test en 4 questions)", url: IMP + "/professionnel/la-facturation-electronique-quest-ce-que-ca-change-pour-moi" },
  liste: { label: "impots.gouv.fr : Je consulte la liste des plateformes agréées (modifié le 07/12/2026)", url: IMP + "/je-consulte-la-liste-des-plateformes-agreees" },
  micro: { label: "DGFiP : dépliant « La facturation électronique, les microentreprises » (mai 2026)", url: PDF + "facturation-electronique---depliant-microentreprises.pdf" },
  faq: { label: "DGFiP : FAQ « Je découvre la facturation électronique » (version du 01/09/2026)", url: PDF + "faq---fe_je-decouvre-la-facturation-electronique.pdf" },
  fiche7: { label: "DGFiP : fiche 7, transmission des données de transaction (mise à jour octobre 2026)", url: PDF + "fiche-7_tpe_transmission-des-donnees-de-transaction.pdf" },
  fiches: { label: "impots.gouv.fr : fiches pédagogiques pour les TPE et PME (12 fiches)", url: IMP + "/fiches-pedagogiques-destination-des-tpe-et-pme-pour-mieux-comprendre-la-facturation-electronique" },
  sanctions: { label: "Service-Public Entreprendre : « Facturation électronique : les sanctions évoluent » (20/02/2026, loi de finances 2026, art. 123)", url: "https://entreprendre.service-public.gouv.fr/actualites/A18802" },
  clubic: { label: "Clubic : « Le Sénat vient de doucher les espoirs d'un assouplissement » (1er décembre 2026, presse)", url: "https://www.clubic.com/actualite-642007-auto-entrepreneurs-le-senat-vient-de-doucher-les-espoirs-d-un-assouplissement-de-la-facturation-electronique.html" },
  publicsenat: { label: "Public Sénat : calendrier final des dernières séances sur le budget 2027 (presse)", url: "https://www.publicsenat.fr/actualites/politique/budget-2027-le-calendrier-final-des-dernieres-seances-au-parlement" }
};

export const a = (k) => `<a href="${SRC[k].url}" rel="noopener">${SRC[k].label}</a>`;
export const sources = (...ks) => `<section class="sources" aria-labelledby="src"><h2 id="src">Sources officielles</h2><ul>${ks.map((k) => `<li>${a(k)}</li>`).join("")}</ul><p class="date-maj">Page vérifiée le {{DATE_FR}}. Les règles peuvent évoluer : en cas de doute, la page officielle prime.</p></section>`;
export const slot = (name) => `<!-- EMPLACEMENT-NEUTRE:${name} (aucun lien d'affiliation tant qu'aucun programme n'est validé) -->`;

export const pages = [
{
  slug: "", nav: null, title: "Facture électronique 2027 : préparez-vous sans jargon",
  desc: "Ce que la facture électronique change pour les artisans et micro-entrepreneurs, avec les dates officielles, les sources de la DGFiP et un outil pour savoir où vous en êtes.",
  body: () => `
<section class="hero">
<h1>Facture électronique : ce qui change vraiment pour les artisans et micro-entrepreneurs</h1>
<div class="reponse">
<p><strong>En bref (source : DGFiP).</strong> Depuis le <strong>1er septembre 2026</strong>, toute entreprise doit pouvoir <strong>recevoir</strong> des factures électroniques. Les micro et petites entreprises doivent <strong>émettre</strong> les leurs et transmettre leurs données (e-reporting) <strong>au plus tard le 1er septembre 2027</strong>, via une plateforme agréée.</p>
<p>Les micro-entrepreneurs sont concernés, avec ou sans TVA.</p>
</div>
<p style="margin-top:1.2rem"><a class="bouton" href="{{ROOT}}suis-je-pret/">Suis-je prêt pour septembre 2027 ? (2 minutes)</a></p>
</section>

<h2>Les 5 réponses à connaître</h2>
<ul class="cartes">
<li><a href="{{ROOT}}calendrier-facture-electronique/">Le calendrier officiel</a><p>Les deux dates qui comptent et le point sur les débats de suspension.</p></li>
<li><a href="{{ROOT}}micro-entrepreneur-franchise-tva/">Micro-entrepreneur : suis-je concerné ?</a><p>Oui, même en franchise en base de TVA. Ce que ça implique.</p></li>
<li><a href="{{ROOT}}choisir-plateforme-agreee/">Choisir une plateforme agréée</a><p>Les questions à poser avant de signer, sans classement ni publicité.</p></li>
<li><a href="{{ROOT}}e-reporting/">E-reporting : particuliers et étranger</a><p>Quand une facture électronique, quand des données de transaction.</p></li>
<li><a href="{{ROOT}}artisans-batiment/">Artisans du bâtiment</a><p>Devis, sous-traitance, autoliquidation, clients particuliers.</p></li>
</ul>

<div class="alerte"><strong>Au 8 décembre 2026 :</strong> le calendrier officiel n'a pas changé. Des amendements de suspension ont été votés puis annulés ou rejetés ; le budget 2027 n'est pas encore définitivement adopté. <a href="{{ROOT}}calendrier-facture-electronique/#actualite">Le détail, daté et sourcé.</a></div>

<h2>Notre engagement</h2>
<ul>
<li>Chaque date et chaque règle renvoie à une page officielle (impots.gouv.fr, DGFiP, Service-Public).</li>
<li>Pas de classement de marques, pas de lien d'affiliation, pas de publicité.</li>
<li>Pas de cookies, pas de statistiques de visite, pas de formulaire : rien n'est collecté sur vous.</li>
</ul>
<p>Ce site est indépendant : il n'est ni l'administration, ni un conseil juridique ou comptable. <a href="{{ROOT}}a-propos/">Notre méthode</a>.</p>
${sources("decouvre", "micro", "faq")}`
},

{
  slug: "calendrier-facture-electronique", nav: "Calendrier", title: "Calendrier de la facture électronique : 1er septembre 2026 et 1er septembre 2027",
  desc: "Les dates officielles de la réforme pour un artisan ou un micro-entrepreneur : réception depuis le 1er septembre 2026, émission et e-reporting au plus tard le 1er septembre 2027.",
  body: () => `
<h1>Calendrier de la facture électronique : les dates officielles</h1>
<div class="reponse">
<p><strong>Réception : depuis le 1er septembre 2026, pour toutes les entreprises.</strong> <strong>Émission et e-reporting : au plus tard le 1er septembre 2027 pour les petites et micro-entreprises.</strong></p>
<p class="date-maj">Source : impots.gouv.fr, page « Je découvre la facturation électronique ».</p>
</div>
<table>
<caption class="date-maj">Dates pour une micro-entreprise ou une TPE</caption>
<thead><tr><th>Date</th><th>Ce qui s'applique</th></tr></thead>
<tbody>
<tr><td><strong>1er septembre 2026</strong></td><td>Toutes les entreprises doivent pouvoir <strong>recevoir</strong> des factures électroniques (fournisseurs d'énergie, de téléphonie, d'accès internet, etc.). Les grandes entreprises et les entreprises de taille intermédiaire <strong>émettent</strong> déjà toutes leurs factures au format électronique.</td></tr>
<tr><td><strong>1er septembre 2027 au plus tard</strong></td><td>Les petites et micro-entreprises (dont les auto-entrepreneurs) <strong>émettent</strong> leurs factures au format électronique et transmettent leurs <strong>données de transaction</strong> (e-reporting), via une plateforme agréée.</td></tr>
</tbody></table>
<p>La DGFiP précise que le calendrier de l'e-reporting est le même que celui de l'émission. Une entreprise qui entre plus tôt dans la facturation électronique n'a pas pour autant à anticiper l'e-reporting : elle peut y entrer séparément, au plus tard le 1er septembre 2027 (FAQ, question 1.3).</p>

<h2>Même si je n'émets aucune facture ?</h2>
<p>Oui, la réception est obligatoire. La DGFiP donne l'exemple d'un médecin généraliste ou d'un ostéopathe, qui doit avoir choisi une plateforme agréée dès le 1er septembre 2026 pour recevoir les factures de ses fournisseurs d'énergie ou d'accès internet (FAQ, question 1.2).</p>

<h2 id="actualite">Point d'actualité : la réforme est-elle suspendue ? (8 décembre 2026)</h2>
<div class="alerte">
<p><strong>Non, le calendrier officiel est inchangé à ce jour.</strong> Voici ce que dit la presse, qui n'est pas une source officielle :</p>
<ul>
<li>Début novembre 2026, l'Assemblée nationale a voté une exemption des obligations de facturation électronique pour les PME, microentreprises et exploitants agricoles. Le lendemain, le rejet de la partie recettes du budget 2027 l'a rendue caduque.</li>
<li>Le 28 novembre 2026, le Sénat a rejeté plusieurs amendements : deux moratoires, un seuil de 150 ou 250 € TTC, des dispenses selon le chiffre d'affaires et une exemption pour la franchise en base de TVA.</li>
<li>Au 8 décembre 2026, le budget 2027 n'est pas encore définitivement adopté (adoption visée vers le 18 ou 19 décembre, selon Public Sénat).</li>
</ul>
<p>Tant que le texte définitif n'est pas publié, un changement ne peut pas être exclu. Seule la loi publiée et les pages de la DGFiP font foi. Cette page sera mise à jour.</p>
<p class="date-maj">Sources de presse : <a href="${SRC.clubic.url}" rel="noopener">Clubic, 1er décembre 2026</a> ; <a href="${SRC.publicsenat.url}" rel="noopener">Public Sénat</a>.</p>
</div>
<p><strong>Notre conseil.</strong> Même en cas de report de l'émission, l'obligation de réception court déjà depuis le 1er septembre 2026 et il faut choisir une plateforme à cet effet. Préparer son outil en avance coûte peu.</p>
<p><a class="bouton" href="{{ROOT}}suis-je-pret/">Faire le test</a></p>
${sources("decouvre", "faq", "micro")}`
},

{
  slug: "micro-entrepreneur-franchise-tva", nav: "Micro-entrepreneur", title: "Micro-entrepreneur et facture électronique : suis-je concerné ?",
  desc: "Oui, même en franchise en base de TVA (article 293 B). Ce que la DGFiP demande aux micro-entrepreneurs, avec les dates et les sources.",
  body: () => `
<h1>Micro-entrepreneur : suis-je concerné par la facture électronique ?</h1>
<div class="reponse">
<p><strong>Oui, que vous facturiez ou non de la TVA.</strong> Dès lors que vous exercez une activité économique à titre habituel et indépendant, avec des clients particuliers ou professionnels, en France ou à l'étranger.</p>
<p class="date-maj">Source : dépliant DGFiP « Les microentreprises » (mai 2026).</p>
</div>
<h2>Et en franchise en base de TVA (article 293 B) ?</h2>
<p>La DGFiP le dit expressément : si vous êtes assujetti non redevable de la TVA au titre de l'article 293 B du Code général des impôts, vous êtes également concerné. La réforme s'applique aux entreprises assujetties à la TVA quel que soit leur chiffre d'affaires, leur forme juridique ou leur régime, y compris les indépendants et les professions libérales.</p>

<h2>Ce qui change concrètement</h2>
<table>
<thead><tr><th>Votre client</th><th>Ce que vous devez faire</th><th>À partir du</th></tr></thead>
<tbody>
<tr><td>Un professionnel établi en France</td><td>Émettre une <strong>facture électronique</strong> via une plateforme agréée</td><td>1er septembre 2027 au plus tard</td></tr>
<tr><td>Un particulier (ou une association à but non lucratif)</td><td>Pas de facture électronique : <strong>e-reporting</strong> (chiffre d'affaires par jour)</td><td>1er septembre 2027 au plus tard</td></tr>
<tr><td>Un client ou fournisseur à l'étranger</td><td>Pas de facture électronique : <strong>e-reporting</strong> d'une partie des données de la facture</td><td>1er septembre 2027 au plus tard</td></tr>
<tr><td>Vos fournisseurs (énergie, téléphone, logiciels…)</td><td><strong>Recevoir</strong> leurs factures électroniques</td><td>Depuis le 1er septembre 2026</td></tr>
</tbody></table>
<p>Détails dans la page <a href="{{ROOT}}e-reporting/">E-reporting</a>.</p>

<h2>Une facture électronique, ce n'est pas un PDF</h2>
<p>Selon la DGFiP, c'est un document dématérialisé et standardisé qui contient les données obligatoires sous forme structurée, répondant à des normes européennes. Un PDF ordinaire envoyé par e-mail ou une facture papier scannée ne sera plus conforme pour les factures entre entreprises françaises. Les formats cités par la DGFiP sont UBL, CII ou un format mixte (fichier de données structurées plus fichier image).</p>

<h2>Faut-il un comptable, un compte pro ou un logiciel ?</h2>
<p>La DGFiP ne l'exige pas. Elle indique qu'il ne sera pas forcément nécessaire d'acquérir un logiciel de facturation ou un équipement spécifique : les plateformes agréées pourront proposer des services complémentaires pour transmettre les données de transaction (FAQ, question 9.2). Vous devez en revanche passer par une plateforme agréée, directement ou via un logiciel compatible.</p>

<h2>Y a-t-il un seuil de chiffre d'affaires ou de montant ?</h2>
<p>La DGFiP n'en prévoit pas pour le périmètre de la réforme : elle concerne les entreprises quel que soit leur chiffre d'affaires. Des amendements visant à créer un seuil ont été rejetés au Sénat le 28 novembre 2026 (<a href="${SRC.clubic.url}" rel="noopener">presse</a>).</p>

<h2>Que risque-t-on ?</h2>
<p>Les montants de la loi de finances pour 2026 : 50 € par facture électronique non émise (plafond de 15 000 € par année civile) ; 500 € par transmission de données manquante (plafond de 15 000 € par année civile) ; pour la non-désignation d'une plateforme de réception, mise en demeure de 3 mois puis 500 €, puis 1 000 € tous les trois mois tant que la situation n'est pas régularisée. Pas de sanction pour une première infraction réparée spontanément ou dans les 30 jours d'une première demande de l'administration (infraction de l'année en cours et des trois années précédentes). Source : Service-Public Entreprendre. D'anciens sites citent encore 15 € et 250 € : ces montants ont été remplacés.</p>
<p><a class="bouton" href="{{ROOT}}suis-je-pret/">Voir ce qui me concerne</a></p>
${sources("micro", "decouvre", "faq", "sanctions")}`
},

{
  slug: "choisir-plateforme-agreee", nav: "Plateforme agréée", title: "Choisir une plateforme agréée de facturation électronique : les bonnes questions",
  desc: "Plateforme agréée, solution compatible, offre gratuite : ce que dit la DGFiP et les questions à poser avant de choisir. Sans classement ni publicité.",
  body: () => `
<h1>Choisir une plateforme agréée : les bonnes questions avant de signer</h1>
<div class="reponse">
<p><strong>Le choix est libre.</strong> Vous pouvez choisir une ou plusieurs plateformes agréées et en changer à tout moment (DGFiP, FAQ 2.1). Elle peut être différente de celle de vos clients ou fournisseurs.</p>
<p>Nous ne classons pas les plateformes et nous ne touchons aucune commission : cette page vous aide à choisir, pas à acheter.</p>
</div>

<h2>Plateforme agréée, solution compatible : la différence</h2>
<ul>
<li><strong>Plateforme agréée</strong> : entreprise privée immatriculée par l'État, qui émet, transmet et reçoit les factures et transmet les données à l'administration.</li>
<li><strong>Solution compatible</strong> : votre logiciel de facturation ou de caisse, qui doit être <em>connecté</em> à une plateforme agréée.</li>
</ul>
<p>La liste officielle comporte deux tableaux : les opérateurs ayant satisfait à l'ensemble des conditions (tests d'interopérabilité compris) et ceux qui ont déposé un dossier complet mais attendent leur immatriculation définitive. Vérifiez dans quelle liste figure l'opérateur. La liste est mise à jour régulièrement (dernière modification de la page : 7 décembre 2026).</p>
<p><a href="${SRC.liste.url}" rel="noopener">Consulter la liste officielle</a></p>

<h2>Trois situations (DGFiP)</h2>
<table>
<thead><tr><th>Votre situation</th><th>Que faire</th></tr></thead>
<tbody>
<tr><td>J'utilise un logiciel dont l'éditeur est en démarche d'agrément</td><td>Il pourrait inclure la facture électronique, avec ou sans surcoût selon son offre.</td></tr>
<tr><td>J'utilise un logiciel dont l'éditeur n'a pas fait la démarche</td><td>Assurez-vous qu'il soit « solution compatible ».</td></tr>
<tr><td>Je n'utilise pas de logiciel</td><td>Identifiez vos besoins en facturation et comparez les offres. Certaines plateformes proposent un socle de services gratuit pour être en conformité.</td></tr>
</tbody></table>

<h2>Les questions à poser à la plateforme</h2>
<ol>
<li>Le service couvre-t-il la <strong>réception</strong>, l'<strong>émission</strong> et l'<strong>e-reporting</strong> (clients particuliers et étranger) ?</li>
<li>Si l'offre est gratuite : y a-t-il des plafonds (nombre de factures, utilisateurs, chiffre d'affaires) ? Que devient le prix au-delà ?</li>
<li>L'opérateur est-il dans la liste des opérateurs immatriculés, ou en attente d'immatriculation définitive ?</li>
<li>Vos factures et données restent-elles <strong>récupérables</strong> si vous changez de plateforme ? (changement possible à tout moment selon la DGFiP)</li>
<li>Quels formats sont gérés pour importer vos devis, clients et produits ?</li>
<li>Le support répond-il en français, et sous quel délai ?</li>
<li>Y a-t-il un engagement de durée, des frais de résiliation ?</li>
</ol>
<p class="info">Pour recevoir vos factures, vous signez un accord avec la plateforme choisie : elle est ensuite désignée comme plateforme de réception dans l'annuaire des destinataires géré par l'administration (FAQ 2.1).</p>

<div class="slot"><strong>Ressources officielles pour vous aider.</strong> La DGFiP recommande aussi de contacter les chambres de métiers et de l'artisanat, les chambres de commerce et d'industrie, les fédérations professionnelles, les experts-comptables et les banques (dépliant microentreprises). ${slot("choix-plateforme")}</div>
${sources("liste", "micro", "faq")}`
},

{
  slug: "e-reporting", nav: "E-reporting", title: "E-reporting : particuliers, clients étrangers, que faut-il transmettre ?",
  desc: "Quand une facture électronique, quand des données de transaction : les règles de la DGFiP pour les ventes aux particuliers et les clients à l'étranger.",
  body: () => `
<h1>E-reporting : ce qu'il faut transmettre pour les particuliers et l'étranger</h1>
<div class="reponse">
<p><strong>Votre client décide de l'obligation.</strong> Particulier ou entreprise française assujettie ? Entreprise à l'étranger ? La DGFiP demande de regarder d'abord la qualité de votre client (FAQ, question 1.1).</p>
</div>
<table>
<thead><tr><th>Votre client</th><th>Obligation</th></tr></thead>
<tbody>
<tr><td>Un particulier ou une personne morale non assujettie à la TVA (par exemple une association à but non lucratif), en France ou à l'étranger</td><td><strong>E-reporting</strong> de transaction</td></tr>
<tr><td>Un professionnel établi en France</td><td><strong>Facture électronique</strong></td></tr>
<tr><td>Un professionnel établi hors de France</td><td>Pas de facture électronique, mais <strong>e-reporting</strong></td></tr>
</tbody></table>

<h2>Que transmet-on pour les particuliers ?</h2>
<p>Votre chiffre d'affaires réalisé <strong>par jour</strong> (réparti par taux de TVA si nécessaire). Aucune donnée personnelle n'est demandée ni transmise pour ces opérations : seules des données globalisées à la journée, pas opération par opération (fiche 7). Vous pouvez continuer à adresser la facture à votre client particulier par le canal de votre choix (FAQ 9.1).</p>

<h2>Et pour les clients ou fournisseurs à l'étranger ?</h2>
<p>Une partie des données de la facture est transmise, facture par facture, par votre plateforme agréée (les mêmes que pour la facture électronique, sauf le numéro de SIREN, d'après la fiche 7). Les importations de biens sont exclues (déjà déclarées aux douanes).</p>

<h2>Quand et à quel rythme ?</h2>
<p>À compter du 1er septembre 2027. Les données ne sont pas envoyées au fil de l'eau : la fréquence dépend du régime de TVA. La DGFiP donne l'exemple d'une entreprise en franchise en base, qui transmet tous les deux mois, et d'une entreprise au réel normal mensuel, qui transmet trois fois par mois (FAQ 9.3). Les échéances précises figurent dans le tableau annexe de la DGFiP.</p>

<h2>Comment ?</h2>
<p>Par l'intermédiaire d'une plateforme agréée : les données peuvent être saisies directement sur la plateforme ou transmises depuis une solution compatible (logiciel de caisse, de facturation). Il n'est pas forcément nécessaire d'acheter un logiciel (FAQ 9.2).</p>

<h2>Données de paiement : à part</h2>
<p>La transmission des données de paiement concerne les opérations dont la TVA est exigible à l'encaissement (prestations de services, acomptes). Elle n'est pas à faire si l'entreprise a opté pour la TVA sur les débits ou si le client est redevable de la TVA (opérations auto-liquidées). C'est le fournisseur, donc l'émetteur de la facture, qui porte l'obligation (FAQ 10.1 et 10.2). En cas de doute sur votre situation en franchise en base, demandez à votre plateforme ce qu'elle gère : nous ne trancherons pas au-delà de la FAQ.</p>

<h2>Opérations hors champ</h2>
<p>Les opérations hors du champ de la TVA, ou exonérées au titre des articles 261 à 261 E du CGI, ne relèvent ni de la facture électronique ni de l'e-reporting (FAQ 1.2 et 7.2).</p>
${sources("fiche7", "faq", "decouvre")}`
},

{
  slug: "artisans-batiment", nav: "Artisans du bâtiment", title: "Artisans du bâtiment et facture électronique : devis, sous-traitance, particuliers",
  desc: "Devis, bons de commande, sous-traitance avec autoliquidation, clients particuliers : ce qui change et ce qui ne change pas sur un chantier, selon la DGFiP.",
  body: () => `
<h1>Artisans du bâtiment : ce qui change sur le chantier</h1>
<div class="reponse">
<p><strong>Trois choses à retenir.</strong> (1) Les devis et bons de commande ne sont pas des factures : ils restent hors du dispositif. (2) Vos clients particuliers relèvent de l'e-reporting, pas de la facture électronique. (3) Vos clients professionnels, dont les entreprises pour lesquelles vous sous-traitez, recevront des factures électroniques via leur plateforme.</p>
</div>

<h2>Devis et bons de commande</h2>
<p>La DGFiP précise que les documents autres que des factures ne sont pas dans le champ du dispositif et continuent à être échangés selon le mode choisi par l'entreprise (FAQ 4.1). Seule la <strong>facture</strong> est concernée.</p>

<h2>Client particulier</h2>
<p>Vous transmettez à l'administration votre chiffre d'affaires par jour via une plateforme agréée (e-reporting), sans données personnelles. Vous pouvez continuer à envoyer la facture à votre client par le canal de votre choix. Détail : <a href="{{ROOT}}e-reporting/">page E-reporting</a>.</p>

<h2>Client professionnel établi en France</h2>
<p>Facture électronique obligatoire à partir du 1er septembre 2027 au plus tard pour vous. Votre client, lui, doit pouvoir recevoir des factures électroniques depuis le 1er septembre 2026. La facture doit comporter les mentions obligatoires habituelles et quatre mentions supplémentaires : le SIREN du client, la catégorie de l'opération (livraison de biens, prestation de services ou les deux), l'option de paiement de la TVA sur les débits le cas échéant, et l'adresse de livraison si elle diffère de celle de facturation (FAQ 3.4).</p>
<p>La facture est émise dès la réalisation du fait générateur retenu pour la TVA. Les factures continuent d'être déposées « au fil de l'eau » (FAQ 3.5 et 4).</p>

<h2>Sous-traitance et autoliquidation</h2>
<p>Entre professionnels établis en France, la facture reste une facture électronique. La DGFiP indique que pour les opérations donnant lieu à autoliquidation, par exemple les prestations dans le bâtiment, les données de paiement n'ont pas à être transmises (pages « Je découvre » et FAQ 10.1).</p>

<h2>Acomptes</h2>
<p>La DGFiP mentionne les acomptes parmi les cas où la TVA est due à l'encaissement, donc concernés par la transmission des données de paiement (FAQ 10.1), sauf option pour la TVA sur les débits ou autoliquidation. Pour la forme précise des factures d'acompte, de situation et la retenue de garantie, nous publierons des pages dédiées dès que la documentation officielle correspondante aura été relue ; en attendant, demandez la règle à votre plateforme.</p>

<h2>Ce que nous ne savons pas encore dire</h2>
<p>Les règles de détail pour les situations de travaux et la retenue de garantie ne sont pas détaillées dans la FAQ générale. Nous ne les inventons pas.</p>
<p><a class="bouton" href="{{ROOT}}suis-je-pret/">Faire le test (avec option sous-traitance)</a></p>
${sources("faq", "decouvre", "fiche7", "fiches")}`
},

{
  slug: "suis-je-pret", nav: "Outil : suis-je prêt ?", title: "Suis-je prêt pour septembre 2027 ? Test gratuit pour artisans et micro-entrepreneurs",
  desc: "Répondez à 6 questions : obligations, actions à mener et jours restants avant le 1er septembre 2027. Calcul dans votre navigateur, aucune donnée envoyée.",
  scripts: ["tool.js"],
  body: () => `
<h1>Suis-je prêt pour septembre 2027 ?</h1>
<p class="reponse">Six questions, deux minutes. Le résultat liste vos obligations et vos actions, chacune avec sa source. <strong>Rien n'est envoyé</strong> : le calcul se fait dans votre navigateur, sans cookie.</p>
<form id="outil-form" novalidate>
<fieldset><legend>1. Votre régime de TVA</legend>
<label><input type="radio" name="tva" value="franchise"> Franchise en base de TVA (pas de TVA sur mes factures)</label>
<label><input type="radio" name="tva" value="tva"> Je facture de la TVA</label>
<label><input type="radio" name="tva" value="nsp" checked> Je ne sais pas</label></fieldset>
<fieldset><legend>2. À qui facturez-vous ? (plusieurs réponses possibles)</legend>
<label><input type="checkbox" name="c_pro"> Des entreprises établies en France</label>
<label><input type="checkbox" name="c_part"> Des particuliers (ou associations à but non lucratif)</label>
<label><input type="checkbox" name="c_etr"> Des clients ou fournisseurs à l'étranger</label>
<label><input type="checkbox" name="sous"> Je suis sous-traitant dans le bâtiment (autoliquidation de la TVA)</label></fieldset>
<fieldset><legend>3. Comment facturez-vous aujourd'hui ?</legend>
<label><input type="radio" name="outil" value="aucun"> Sans logiciel (Word, Excel, papier)</label>
<label><input type="radio" name="outil" value="pa"> Avec un logiciel dont l'éditeur annonce une plateforme agréée</label>
<label><input type="radio" name="outil" value="nonpa"> Avec un logiciel dont l'éditeur n'annonce rien</label>
<label><input type="radio" name="outil" value="nsp" checked> Je ne sais pas</label></fieldset>
<fieldset><legend>4. Avez-vous désigné une plateforme agréée pour recevoir vos factures ?</legend>
<label><input type="radio" name="reception" value="oui"> Oui</label>
<label><input type="radio" name="reception" value="non"> Non</label>
<label><input type="radio" name="reception" value="nsp" checked> Je ne sais pas</label></fieldset>
<button type="submit" class="bouton">Voir mon résultat</button>
</form>
<div id="outil-resultat" hidden aria-live="polite"></div>
<noscript><p class="alerte">Cet outil nécessite JavaScript. Sans lui, consultez le <a href="${SRC.change.url}" rel="noopener">test officiel en 4 questions</a> sur impots.gouv.fr.</p></noscript>
<p class="info">Pour un test officiel, la DGFiP propose aussi <a href="${SRC.change.url}" rel="noopener">« Qu'est-ce que ça change pour moi ? »</a>.</p>
${sources("decouvre", "micro", "faq", "fiche7")}`
},

{
  slug: "a-propos", nav: null, title: "À propos et méthode",
  desc: "Qui publie ce site, comment les informations sont vérifiées et comment le site est financé.",
  body: () => `
<h1>À propos et méthode</h1>
<h2>Ce que nous faisons</h2>
<p>Nous expliquons la réforme de la facture électronique en réponses courtes, pour les artisans et les micro-entrepreneurs, avec les dates et règles de l'administration.</p>
<h2>Comment nous vérifions</h2>
<ul>
<li>Une affirmation de règle ou de date n'est publiée que si elle figure dans une source officielle (impots.gouv.fr, DGFiP, Service-Public). Le lien est donné sur la page.</li>
<li>La presse est signalée comme telle et ne sert que pour l'actualité (débats parlementaires).</li>
<li>Chaque page porte sa date de vérification. Quand une règle change, nous mettons la page à jour et nous modifions la date.</li>
<li>Nous écrivons « nous ne savons pas encore » quand la documentation officielle ne tranche pas.</li>
</ul>
<h2>Indépendance et financement</h2>
<p>Le site n'affiche aucune publicité et aucun lien d'affiliation à ce jour. Si cela change, nous l'écrirons sur chaque page concernée, avec le nom du partenaire, et cela n'influencera pas nos explications des règles.</p>
<h2>Limites</h2>
<p>Ce site ne remplace pas un conseil juridique, fiscal ou comptable. Il n'est pas affilié à l'administration. Signalez une erreur à l'adresse indiquée dans les <a href="{{ROOT}}mentions-legales/">mentions légales</a>.</p>
<h2>Données personnelles</h2>
<p>Aucun cookie, aucun outil de mesure d'audience, aucun formulaire : le site ne collecte rien. L'outil de test fonctionne entièrement dans votre navigateur.</p>`
},

{
  slug: "mentions-legales", nav: null, title: "Mentions légales",
  desc: "Éditeur, hébergeur et données personnelles du site.",
  body: (cfg) => {
    const e = cfg.editor || {};
    const ed = e.mode === "entreprise"
      ? `<p><strong>Éditeur :</strong> ${e.name}, entrepreneur individuel${e.siret ? ", SIRET " + e.siret : ""}. ${e.address ? "Adresse : " + e.address + "." : ""}<br>Contact : ${e.email}</p>`
      : `<p><strong>Éditeur :</strong> site édité à titre non professionnel par une personne physique. Conformément à l'article 6, III, 2° de la loi n° 2004-575 du 21 juin 2004 (LCEN), l'identité de l'éditeur est communiquée à l'hébergeur, qui peut la transmettre à l'autorité judiciaire.<br>Contact : ${e.email || "<em>(adresse de contact à renseigner)</em>"}</p>`;
    return `
<h1>Mentions légales</h1>
${ed}
<p><strong>Hébergeur :</strong> ${cfg.host.name}, ${cfg.host.address}, <a href="${cfg.host.url}" rel="noopener">${cfg.host.url}</a>.</p>
<h2>Propriété et responsabilité</h2>
<p>Les textes sont rédigés à partir de sources officielles citées sur chaque page. Ils sont fournis à titre d'information et ne constituent pas un conseil juridique, fiscal ou comptable. Seules les pages officielles de l'administration font foi.</p>
<h2>Données personnelles et cookies</h2>
<p>Ce site ne dépose aucun cookie, n'utilise aucun outil de mesure d'audience et ne contient aucun formulaire de collecte. L'outil « Suis-je prêt ? » fonctionne dans votre navigateur et n'envoie aucune donnée. L'hébergeur peut enregistrer des journaux techniques de connexion (adresse IP) pour la sécurité du service.</p>
<h2>Liens</h2>
<p>Les liens vers des sites tiers (administration, presse) sont fournis pour la source ; nous ne maîtrisons pas leur contenu.</p>`;
  }
}
];
