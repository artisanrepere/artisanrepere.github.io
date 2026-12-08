// Pages 8 à 13 du plan (demande prouvée). Chaque page cite ses sources officielles.
import { SRC, a, sources } from "./pages.mjs";
Object.assign(SRC, {
  toutSavoir: { label: "Service-Public Entreprendre : Tout savoir sur la facturation (vérifié le 7 août 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23208" },
  fiche4: { label: "DGFiP : fiche 4, premières étapes pour mon entreprise (octobre 2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-4_tpe-premieres-etapes-pour-mon-entreprise.pdf" },
  fiche6: { label: "DGFiP : fiche 6, comment mon entreprise reçoit les factures", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-6_comment-mon-entreprise-va-recevoir-les-factures.pdf" },
  fiche8: { label: "DGFiP : fiche 8, transmission des données de paiement (octobre 2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-8_tpe_transmission-des-donnees-de-paiement.pdf" },
  fiche9: { label: "DGFiP : fiche 9, quel équipement choisir et quel coût (octobre 2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-9_-tpe-quel-equipement-choisir.pdf" }
});
const rep = (h) => `<div class="reponse">${h}</div>`;

export const pagesA = [
{
  slug: "plateforme-gratuite", nav: null, title: "Plateforme de facturation électronique « gratuite » : ce que ça couvre vraiment",
  desc: "La DGFiP indique que certaines plateformes agréées sont gratuites ou à faible coût. Les questions à poser pour savoir ce que « gratuit » inclut.",
  body: () => `
<h1>« Gratuit » : ce que couvre une plateforme agréée gratuite</h1>
${rep(`<p><strong>Des offres gratuites existent, d'après la DGFiP</strong> : plus d'une centaine de plateformes sont agréées, « dont certaines proposent des services à moindre coût (voire gratuits) qui permettent de respecter les obligations réglementaires » (fiche 9). Le dépliant des microentreprises parle d'un « socle de services gratuit ».</p><p>« Gratuit » ne dit pas ce qui est inclus : à vous de le vérifier avant de signer.</p>`)}
<h2>Les 6 questions à poser</h2>
<ol>
<li><strong>Réception</strong> : l'offre gratuite permet-elle de recevoir les factures de vos fournisseurs (obligatoire depuis le 1er septembre 2026) ?</li>
<li><strong>Émission</strong> : permet-elle d'émettre des factures électroniques à vos clients professionnels (obligatoire au plus tard le 1er septembre 2027) ?</li>
<li><strong>E-reporting</strong> : gère-t-elle les données de transaction (clients particuliers, étranger) et, si vous êtes concerné, les données de paiement ?</li>
<li><strong>Plafonds</strong> : nombre de factures, d'utilisateurs, de clients, de chiffre d'affaires ?</li>
<li><strong>Durée et prix ensuite</strong> : l'offre est-elle gratuite pour toujours ou pour une période ? Quel prix après ?</li>
<li><strong>Sortie</strong> : pouvez-vous récupérer vos factures et vos données si vous changez ? (voir <a href="{{ROOT}}changer-de-plateforme/">changer de plateforme</a>)</li>
</ol>
<h2>Ce que dit la DGFiP du coût</h2>
<p>Le coût dépend du niveau de service : le cadre réglementaire impose l'interopérabilité, « pas un logiciel unique ni un modèle économique uniforme ». Pour la DGFiP, passer au papier ou au PDF a déjà un coût caché (ressaisies, contrôles, relances), et la réforme vise à réduire ce temps administratif (fiche 9).</p>
<h2>Faut-il payer un logiciel en plus ?</h2>
<p>Pas forcément. Si vous n'utilisez pas de logiciel spécifique, il est possible de saisir les données directement sur la plateforme agréée choisie (fiche 9). Si vous utilisez déjà un logiciel, vérifiez qu'il est « solution compatible » : conforme aux attendus de la réforme et raccordé à au moins une plateforme agréée.</p>
<p class="info">Nous ne publions pas de prix de plateformes : ils changent et nous n'avons aucun partenariat. Consultez la <a href="${SRC.liste.url}" rel="noopener">liste officielle</a> puis les tarifs affichés par chaque opérateur.</p>
<p><a href="{{ROOT}}choisir-plateforme-agreee/">Voir aussi : choisir une plateforme agréée</a></p>
${sources("fiche9", "micro", "liste")}`
},
{
  slug: "sanctions-amendes", nav: null, title: "Facture électronique : amendes et sanctions pour un artisan ou un micro-entrepreneur",
  desc: "50 € par facture non émise, 500 € par transmission manquante, plafonds de 15 000 € : les montants de la loi de finances 2026, avec les cas où il n'y a pas de sanction.",
  body: () => `
<h1>Amendes : combien, et dans quels cas ?</h1>
${rep(`<p><strong>Trois sanctions principales</strong> (loi de finances pour 2026, article 123) : 50 € par facture électronique non émise ; 500 € par transmission de données manquante ; une amende de 500 € puis 1 000 € tous les 3 mois si vous n'avez pas de plateforme pour <strong>recevoir</strong>. Les deux premières sont plafonnées à 15 000 € par année civile.</p>`)}
<table>
<thead><tr><th>Manquement</th><th>Sanction</th></tr></thead>
<tbody>
<tr><td>Ne pas émettre de facture électronique</td><td><strong>50 €</strong> par facture (auparavant 15 €). Total limité à <strong>15 000 €</strong> par année civile.</td></tr>
<tr><td>Ne pas recourir à une plateforme agréée pour recevoir les factures</td><td>Mise en demeure avec <strong>3 mois</strong> pour se conformer. Puis <strong>500 €</strong>. Nouvelle période de 3 mois, puis <strong>1 000 €</strong>, et 1 000 € tous les trois mois tant que ce n'est pas régularisé.</td></tr>
<tr><td>Ne pas transmettre les données de transaction ou de paiement (e-reporting)</td><td><strong>500 €</strong> par transmission (auparavant 250 €). Total limité à <strong>15 000 €</strong> par année civile.</td></tr>
</tbody></table>
<h2>Quand il n'y a pas de sanction</h2>
<p>Ces sanctions ne sont pas applicables « en cas de première infraction commise au cours de l'année civile en cours et des trois années précédentes si l'infraction a été réparée spontanément ou dans les trente jours suivant une première demande de l'administration » (Service-Public Entreprendre, citant la loi de finances).</p>
<h2>Une autre amende à connaître en sous-traitance</h2>
<p>Dans le bâtiment, si l'entreprise preneuse oublie d'autoliquider la TVA, elle est sanctionnée par une amende de 5 % de la somme déductible, c'est-à-dire la TVA (Code général des impôts, article 1788 A). Voir <a href="{{ROOT}}autoliquidation-sous-traitance/">autoliquidation en sous-traitance</a>.</p>
<h2>Attention aux anciens montants</h2>
<p>De nombreux sites citent encore 15 € et 250 €. Ils ont été remplacés par 50 € et 500 € par la loi de finances pour 2026 (publiée en février 2026).</p>
<p class="info">Les sanctions concernent le non-respect des obligations <strong>à partir de leur entrée en vigueur</strong> : la réception depuis le 1er septembre 2026, l'émission et l'e-reporting à partir du 1er septembre 2027 pour les petites et micro-entreprises. Un moratoire a été débattu en novembre 2026 : voir <a href="{{ROOT}}report-suspension-moratoire/">où en est-on</a>.</p>
${sources("sanctions", "toutSavoir", "decouvre")}`
},
{
  slug: "report-suspension-moratoire", nav: null, title: "Facture électronique : report, suspension ou moratoire ? Où en est-on (décembre 2026)",
  desc: "Chronologie datée des débats de novembre 2026 sur un moratoire pour les TPE, PME et micro-entreprises, et ce qui est officiel à ce jour.",
  body: () => `
<h1>Report, suspension, moratoire : où en est-on ?</h1>
${rep(`<p><strong>Au 8 décembre 2026, le calendrier officiel n'a pas changé</strong> : réception depuis le 1er septembre 2026 ; émission et e-reporting au plus tard le 1er septembre 2027 pour les petites et micro-entreprises. Aucun report n'a été adopté définitivement.</p>`)}
<h2>Chronologie (sources de presse, pas officielles)</h2>
<table>
<thead><tr><th>Date</th><th>Événement</th></tr></thead>
<tbody>
<tr><td>Début novembre 2026</td><td>L'Assemblée nationale vote une exemption des obligations de facturation électronique pour les PME, microentreprises et exploitants agricoles.</td></tr>
<tr><td>Le lendemain</td><td>Le rejet de la partie recettes du budget 2027 rend cette mesure caduque.</td></tr>
<tr><td>28 novembre 2026</td><td>Le Sénat rejette plusieurs amendements : deux moratoires ; un seuil de 150 ou 250 € TTC ; des dispenses selon le chiffre d'affaires (85 000 ou 150 000 €) ; l'exemption des entreprises en franchise en base ; un assouplissement des sanctions pour les microentreprises jusqu'au 31 août 2028.</td></tr>
<tr><td>8 décembre 2026</td><td>Le budget 2027 n'est pas encore définitivement adopté. Public Sénat indique : vote du Sénat et commission mixte paritaire le 9 décembre (échec attendu), nouvelle lecture à l'Assemblée le 11 décembre, motions de censure le 14, adoption visée le 18 ou 19 décembre sous réserve de l'absence de censure.</td></tr>
</tbody></table>
<h2>Que faire en attendant ?</h2>
<ul>
<li>L'obligation de <strong>réception</strong> court déjà. Choisissez une plateforme pour recevoir (voir <a href="{{ROOT}}recevoir-factures-fournisseurs/">recevoir les factures fournisseurs</a>).</li>
<li>Pour l'émission, la DGFiP indique que les TPE/PME peuvent <strong>anticiper</strong> le 1er septembre 2027 en se rapprochant d'une plateforme agréée (FAQ, question 1.3). Rien ne vous y oblige avant.</li>
<li>Faites le <a href="{{ROOT}}suis-je-pret/">test « Suis-je prêt ? »</a> : il compte les jours restants à partir de la date officielle actuelle.</li>
</ul>
<h2>Comment suivre l'actualité fiable</h2>
<p>Seuls la loi publiée au Journal officiel et les pages de la DGFiP font foi. Cette page est mise à jour à chaque décision : vérifiez sa date en bas.</p>
<p class="info"><strong>Notre position.</strong> Nous écrivons ce qui est officiel aujourd'hui. Nous ne parions pas sur un report.</p>
${sources("clubic", "publicsenat", "faq", "decouvre")}`
},
{
  slug: "facture-electronique-pas-pdf", nav: null, title: "Une facture électronique n'est pas un PDF : ce que ça veut dire",
  desc: "Document structuré, formats UBL, CII ou mixte, transmission par une plateforme agréée : ce qui sera accepté entre entreprises et ce qui reste en papier ou PDF.",
  body: () => `
<h1>Une facture électronique n'est pas un PDF</h1>
${rep(`<p><strong>C'est un document standardisé qui contient les données obligatoires sous forme structurée</strong>, c'est-à-dire exploitables par un ordinateur, et transmis par une plateforme agréée. Un PDF ordinaire envoyé par e-mail, ou une facture papier scannée, ne sera plus conforme entre entreprises françaises.</p>`)}
<h2>Les formats cités par la DGFiP</h2>
<ul><li>UBL</li><li>CII</li><li>ou un format mixte : un fichier de données structurées plus un fichier image</li></ul>
<p>Vous n'avez pas à fabriquer ces fichiers vous-même : votre logiciel ou votre plateforme agréée les produit à partir des informations que vous saisissez.</p>
<h2>Ce qui peut rester en papier ou en PDF</h2>
<p>Quand l'opération n'est pas soumise à l'obligation de facturation électronique : un client <strong>particulier</strong> (en France ou à l'étranger) ou une <strong>entreprise établie à l'étranger</strong>. La DGFiP donne l'exemple d'un coiffeur qui remet une facture à un client particulier. Pour ces opérations, l'e-reporting peut s'appliquer. Voir <a href="{{ROOT}}client-particulier/">client particulier</a> et <a href="{{ROOT}}client-etranger/">client étranger</a>.</p>
<h2>Pourquoi un PDF ne suffit plus</h2>
<p>Les données de la facture doivent être extraites automatiquement par la plateforme de l'émetteur pour être transmises à l'administration : c'est ce qui permet le pré-remplissage des déclarations de TVA. L'administration ne récupère pas toutes les mentions, mais une liste de données définies (26 données obligatoires en 2026, 34 dès 2027, d'après la FAQ).</p>
<h2>Et ma facture Word ou Excel ?</h2>
<p>Pour vos clients professionnels établis en France, à partir du 1er septembre 2027 au plus tard, la facture devra passer par une plateforme agréée ou une solution compatible. Un logiciel ou une plateforme peut remplacer Word ou Excel : voir <a href="{{ROOT}}choisir-plateforme-agreee/">choisir une plateforme</a>.</p>
${sources("decouvre", "faq", "toutSavoir", "micro")}`
},
{
  slug: "annuaire-adresse-facturation", nav: null, title: "L'annuaire et l'adresse de facturation électronique : comment ça marche",
  desc: "Pour recevoir des factures électroniques, vous signez un accord avec une plateforme agréée, désignée dans l'annuaire des destinataires géré par l'administration.",
  body: () => `
<h1>L'annuaire et l'adresse de facturation électronique</h1>
${rep(`<p><strong>Pour recevoir vos factures, vous choisissez une plateforme agréée et vous signez un accord avec elle.</strong> Elle est ensuite désignée comme plateforme de réception dans l'annuaire des destinataires de factures, géré par l'administration (FAQ DGFiP, questions 2.1 et 3.3).</p>`)}
<h2>Ce qu'il faut retenir</h2>
<ul>
<li>Le choix est <strong>libre</strong>, et vous pouvez désigner <strong>une ou plusieurs</strong> plateformes. Vous pouvez en changer à tout moment.</li>
<li>Pour réceptionner une facture électronique, il faut avoir choisi une plateforme agréée au préalable (fiche 6).</li>
<li>Votre plateforme peut être différente de celle de votre fournisseur ou de votre client : les plateformes échangent entre elles (interopérabilité).</li>
</ul>
<h2>Si votre adresse de facturation électronique n'est pas active</h2>
<p>La documentation officielle ne détaille pas le fonctionnement technique d'une adresse. Faites ces trois vérifications : (1) l'accord avec la plateforme est-il bien signé ? (2) la plateforme a-t-elle bien procédé à votre désignation dans l'annuaire ? (3) l'adresse est-elle bien communiquée à vos fournisseurs ? En cas de blocage, contactez d'abord votre plateforme ; la DGFiP propose aussi le numéro national d'assistance <strong>0 806 807 807</strong> (fiche 4).</p>
<p class="info">Les « statuts » de vos factures (déposée, refusée, encaissée) se suivent sur votre plateforme : on parle du cycle de vie de la facture (FAQ 3.2).</p>
${sources("faq", "fiche6", "fiche4", "liste")}`
},
{
  slug: "recevoir-factures-fournisseurs", nav: null, title: "Recevoir les factures électroniques de ses fournisseurs (obligatoire depuis le 1er septembre 2026)",
  desc: "Même sans émettre aucune facture, toute entreprise doit pouvoir recevoir des factures électroniques depuis le 1er septembre 2026. Ce qu'il faut faire, étape par étape.",
  body: () => `
<h1>Recevoir les factures de ses fournisseurs</h1>
${rep(`<p><strong>Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques</strong>, quelle que soit sa taille, par l'intermédiaire d'une plateforme agréée. Les grandes entreprises et les entreprises de taille intermédiaire émettent déjà toutes leurs factures sous ce format : fournisseurs d'énergie, de téléphonie, d'accès internet, de matériel.</p>`)}
<h2>Les étapes (DGFiP, fiches 4 et 6)</h2>
<ol>
<li><strong>Cartographier</strong> qui vous envoie des factures : électricité, téléphone, internet, fournisseurs de matériaux et de matériel.</li>
<li><strong>Choisir une plateforme agréée</strong>, ou vérifier que votre logiciel actuel est « solution compatible » (voir <a href="{{ROOT}}choisir-plateforme-agreee/">choisir une plateforme</a>).</li>
<li><strong>Signer l'accord</strong> avec la plateforme : elle est désignée dans l'annuaire (voir <a href="{{ROOT}}annuaire-adresse-facturation/">annuaire</a>).</li>
<li><strong>Prévenir vos fournisseurs</strong> de la plateforme choisie (voir ce qu'elle propose pour cela).</li>
</ol>
<h2>Puis-je refuser une facture reçue ?</h2>
<p>Oui, avec motivation, par exemple si vous n'en êtes pas le destinataire. Cette action est définitive et le fournisseur en est informé. Si la facture ne correspond pas au devis ou comporte des erreurs, des statuts provisoires permettent d'informer le fournisseur du litige (FAQ 3.2). Voir <a href="{{ROOT}}facture-refusee-ou-rejetee/">facture refusée ou rejetée</a>.</p>
<h2>Mon fournisseur a émis électroniquement alors qu'il n'y était pas tenu</h2>
<p>Vous devez l'accepter : le destinataire a l'obligation de recevoir une facture électronique dès lors que son émetteur en transmet une (FAQ 5.3).</p>
<h2>Cas d'une activité exonérée ou dispensée de facturation</h2>
<p>Même une entreprise qui n'émet pas de facture doit choisir une plateforme pour recevoir. La DGFiP donne l'exemple d'un médecin généraliste ou d'un ostéopathe (FAQ 1.2, fiche 6).</p>
<h2>Sanction</h2>
<p>Mise en demeure de 3 mois, puis 500 €, puis 1 000 € tous les trois mois tant que ce n'est pas régularisé. Détail : <a href="{{ROOT}}sanctions-amendes/">sanctions</a>.</p>
${sources("fiche4", "fiche6", "faq", "sanctions")}`
}
];
