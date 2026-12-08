// Pages 14 à 25 du plan : cas de chantier. Les affirmations de règle renvoient à une source officielle ;
// ce que la documentation officielle ne détaille pas est écrit comme tel.
import { SRC, sources } from "./pages.mjs";
import "./content_a.mjs";
Object.assign(SRC, {
  exig: { label: "Service-Public Entreprendre : dates d'exigibilité de la TVA (vérifié le 25 septembre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31412" },
  mentions: { label: "Service-Public Entreprendre : mentions obligatoires sur une facture (vérifié le 11 août 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31808" },
  autoliq: { label: "Service-Public Entreprendre : autoliquidation de la TVA en cas de sous-traitance dans le BTP (vérifié le 23 septembre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31983" },
  bofipSituations: { label: "BOFiP-Impôts : TVA, taux applicable aux situations de travaux (ACTU-2014-00031)", url: "https://bofip.impots.gouv.fr/bofip/9279-PGP.html/identifiant%3DACTU-2014-00031" },
  loi71: { label: "Légifrance : loi n° 71-584 du 16 juillet 1971 sur les retenues de garantie dans les marchés de travaux privés (article 1)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039280616" },
  anil: { label: "ANIL : Cour de cassation, 3e chambre civile, 18 décembre 2013, n° 12-29472 (consignation de la retenue de garantie)", url: "https://www.anil.org/documentation-experte/analyses-juridiques-jurisprudence/jurisprudence/jurisprudence-2014/marche-de-travaux-prive-consignation-de-la-retenue-de-garantie/" }
});
const rep = (h) => `<div class="reponse">${h}</div>`;
const nsp = (h) => `<div class="alerte"><strong>Ce que la documentation officielle ne détaille pas.</strong> ${h}</div>`;

export const pagesB = [
{
  slug: "facture-acompte", nav: null, title: "Facture d'acompte sur un chantier : TVA, mentions et facture électronique",
  desc: "Pour des travaux, la TVA devient exigible dès l'encaissement de l'acompte. Mentions, e-reporting des paiements et facture électronique : ce que disent les sources officielles.",
  body: () => `
<h1>Facture d'acompte : ce qui change avec la facture électronique</h1>
${rep(`<p><strong>Pour des travaux (prestations de services), la TVA devient exigible dès l'encaissement d'un acompte</strong> (Service-Public Entreprendre). La facture d'acompte doit mentionner la date de versement de l'acompte. À partir du 1er septembre 2027 au plus tard, elle sera émise sous forme de facture électronique si le client est une entreprise établie en France.</p>`)}
<h2>La règle de TVA</h2>
<p>Pour les prestations de services, y compris les travaux immobiliers, le fait générateur est l'achèvement de la prestation, mais la TVA est exigible à l'encaissement du prix ou d'un acompte. Les entreprises soumises à l'exigibilité à l'encaissement peuvent opter pour l'exigibilité au débit.</p>
<h2>Ce que la facture doit comporter</h2>
<p>Les mentions habituelles d'une facture, avec une précision : la date de la vente ou de la prestation est « le jour effectif de la livraison ou de la fin d'exécution de la prestation (ou la date à laquelle est versé l'acompte) ». Pour toutes les mentions : <a href="{{ROOT}}mentions-obligatoires/">mentions obligatoires</a>.</p>
<h2>Exemple chiffré (illustratif)</h2>
<div class="info"><p>Devis de 8 000 € HT, acompte de 30 % à la commande : 2 400 € HT. Avec un taux de TVA de 10 % (à titre d'exemple : le taux dépend des travaux et du logement), la facture d'acompte indique 2 400 € HT + 240 € de TVA = 2 640 € TTC. Le client verse 2 640 €, et la TVA de 240 € devient exigible à cet encaissement. En franchise en base de TVA : pas de TVA, avec la mention « TVA non applicable » (voir la page <a href="{{ROOT}}mentions-obligatoires/">mentions</a>).</p></div>
<h2>E-reporting des paiements</h2>
<p>Les entreprises qui réalisent des opérations dont la TVA est exigible à l'encaissement (prestations de services, acomptes) doivent transmettre à l'administration les données de paiement : votre SIREN, la date d'encaissement, le montant encaissé, la période de transmission. En cas de paiement partiel, c'est ce montant qui est transmis, et une nouvelle information est transmise au versement du solde. Elles ne sont pas demandées si l'opération est <strong>autoliquidée</strong> ou si vous avez <strong>opté pour la TVA sur les débits</strong> (fiche 8).</p>
<h2>Client particulier</h2>
<p>Une note doit être remise pour une prestation de services supérieure à 25 € TTC, mais elle peut rester en papier. Pas de facture électronique : voir <a href="{{ROOT}}client-particulier/">client particulier</a>.</p>
${nsp("Pour les entreprises en franchise en base de TVA, demandez à votre plateforme comment elle gère les données de paiement liées aux acomptes : la FAQ indique seulement la fréquence de transmission (tous les deux mois pour la franchise en base). Pour le détail d'un cas particulier, votre service des impôts des entreprises ou votre comptable restent les interlocuteurs.")}
${sources("exig", "mentions", "fiche8", "faq", "toutSavoir")}`
},
{
  slug: "situation-de-travaux", nav: null, title: "Situation de travaux : TVA, facturation et facture électronique",
  desc: "Décomptes successifs d'un chantier : taux de TVA applicable, exigibilité à l'encaissement, e-reporting des paiements et limites de la documentation officielle.",
  body: () => `
<h1>Situation de travaux : ce que disent les sources officielles</h1>
${rep(`<p><strong>Une situation de travaux est un décompte d'avancement.</strong> Pour la TVA, la doctrine fiscale indique que, lorsque des travaux immobiliers donnent lieu à des décomptes successifs, il faut appliquer le taux de TVA en vigueur au moment de l'expiration des périodes auxquelles les situations se rapportent (BOFiP).</p>`)}
<h2>Ce qui est officiel</h2>
<ul>
<li><strong>Taux de TVA</strong> : celui en vigueur à l'expiration de la période de chaque situation (BOFiP, TVA-LIQ). Exemple : si le taux applicable change entre deux situations, chaque situation suit le taux de sa propre période.</li>
<li><strong>Exigibilité</strong> : pour des travaux, la TVA est exigible à l'encaissement du prix ou d'un acompte (Service-Public Entreprendre).</li>
<li><strong>Numérotation</strong> : chaque facture porte un numéro unique, dans une séquence chronologique continue, sans rupture.</li>
<li><strong>Paiements partiels</strong> : pour l'e-reporting de paiement, c'est le montant encaissé qui est transmis, et une nouvelle information est transmise au solde (fiche 8).</li>
<li><strong>Client entreprise établie en France</strong> : à partir du 1er septembre 2027 au plus tard, vos factures sont électroniques, donc les factures qui constatent vos situations aussi.</li>
</ul>
<h2>Un exemple pour s'y retrouver</h2>
<div class="info"><p>Marché de 20 000 € HT, facturé en 3 situations : 30 % puis 40 % puis le solde de 30 %. Cela donne 6 000 €, 8 000 € et 6 000 € HT. Chaque situation reçoit son numéro dans la suite des factures. L'e-reporting de paiement, si vous y êtes soumis, porte sur le montant réellement encaissé à chaque règlement.</p></div>
${nsp("La DGFiP ne définit pas la « facture de situation » et ne détaille pas, dans la documentation grand public que nous avons relue, la façon dont elle apparaît dans une facture électronique (par exemple, comment indiquer l'avancement cumulé). La pratique professionnelle varie : demandez à votre logiciel ou à votre plateforme comment la situation est représentée avant d'émettre vos premières factures électroniques.")}
<p>Voir aussi : <a href="{{ROOT}}facture-acompte/">facture d'acompte</a> et <a href="{{ROOT}}retenue-de-garantie/">retenue de garantie</a>.</p>
${sources("bofipSituations", "exig", "fiche8", "toutSavoir")}`
},
{
  slug: "retenue-de-garantie", nav: null, title: "Retenue de garantie sur un chantier : règle des 5 % et facturation",
  desc: "Marchés de travaux privés : retenue limitée à 5 %, consignation ou caution. Ce que le droit prévoit et ce que la documentation de facturation électronique ne dit pas.",
  body: () => `
<h1>Retenue de garantie : ce que prévoit la loi</h1>
${rep(`<p><strong>Dans un marché de travaux privé, la retenue de garantie ne peut pas dépasser 5 % du montant des travaux</strong> (loi n° 71-584 du 16 juillet 1971). Si elle est prévue, le maître de l'ouvrage doit la consigner entre les mains d'un tiers ; à défaut, il doit payer la somme même si des réserves subsistent (Cour de cassation, 18 décembre 2013).</p>`)}
<h2>Les points de droit</h2>
<ul>
<li><strong>Limite</strong> : 5 % du montant des travaux, pour inciter l'entrepreneur à la bonne exécution (ANIL).</li>
<li><strong>Consignation</strong> : impérative, d'après la Cour de cassation. Sans consignation, le client ne peut pas retenir la somme.</li>
<li><strong>Caution</strong> : l'entrepreneur peut éviter la retenue en fournissant une caution personnelle et solidaire d'un établissement financier autorisé, pour un montant égal (loi du 16 juillet 1971).</li>
<li><strong>Marchés publics</strong> : ils relèvent du Code de la commande publique, pas de cette loi.</li>
</ul>
<h2>Exemple chiffré (illustratif)</h2>
<div class="info"><p>Marché de 20 000 € HT avec une retenue de garantie de 5 % : au maximum 1 000 € HT sont retenus. Le client les consigne chez un tiers (ou vous fournissez une caution à la place).</p></div>
${nsp("Les textes de la DGFiP que nous avons relus ne traitent pas la retenue de garantie. Pour la TVA, la règle générale est l'exigibilité à l'encaissement du prix ou d'un acompte ; son application à la somme retenue dépend du contrat et de ce qui est effectivement encaissé. Pour l'e-reporting de paiement, c'est le montant encaissé qui compte. Demandez à votre comptable ou au service des impôts des entreprises avant de choisir comment l'écrire sur vos factures.")}
<p>Voir aussi : <a href="{{ROOT}}situation-de-travaux/">situation de travaux</a>.</p>
${sources("loi71", "anil", "exig", "fiche8")}`
},
{
  slug: "autoliquidation-sous-traitance", nav: null, title: "Autoliquidation de la TVA en sous-traitance dans le bâtiment et facture électronique",
  desc: "Sous-traitant du BTP : facture HT avec la mention « autoliquidation », déclaration de TVA, amende de 5 % en cas d'oubli et effets sur la facture électronique.",
  body: () => `
<h1>Autoliquidation en sous-traitance : ce que doit faire le sous-traitant</h1>
${rep(`<p><strong>Quand vous sous-traitez des travaux du bâtiment pour une entreprise assujettie à la TVA, vous facturez HT et vous ne collectez pas la TVA :</strong> c'est l'entreprise preneuse qui la déclare et la reverse. Votre facture doit obligatoirement comporter la mention « autoliquidation » (Service-Public Entreprendre).</p>`)}
<h2>Quand ça s'applique</h2>
<ul>
<li>Travaux de construction de bâtiment et autres ouvrages immobiliers : travaux de bâtiment de différents corps de métier, travaux publics, travaux d'équipement des immeubles (appareils encastrés, canalisations…), réparation ou réfection d'un immeuble, nettoyage dans le prolongement des travaux.</li>
<li>Les travaux doivent avoir été confiés à un <strong>sous-traitant</strong>. Le lien est établi par un contrat de sous-traitance, ou à défaut par un devis, un bon de commande signé ou un autre document constatant l'accord sur les travaux et leur prix.</li>
<li>Le donneur d'ordre doit être <strong>assujetti à la TVA</strong>. Si vous travaillez directement pour un particulier, vous n'êtes pas sous-traitant : pas d'autoliquidation.</li>
</ul>
<h2>Ce que fait le sous-traitant</h2>
<ul>
<li>Facture <strong>HT</strong> avec la mention « Auto-liquidation ».</li>
<li>Déclare l'opération sur la ligne « Autres opérations non imposables » de sa déclaration de chiffre d'affaires. Il peut quand même déduire la TVA de ses propres dépenses.</li>
<li>Si le sous-traitant est en <strong>franchise en base</strong> de TVA, l'entreprise preneuse n'a pas de TVA à verser.</li>
<li>Délai : pour une prestation dont la TVA est versée par le client, la facture doit être émise au plus tard le <strong>15 du mois suivant</strong> celui de la prestation.</li>
</ul>
<h2>Ce que fait l'entreprise preneuse</h2>
<p>Elle déclare le montant HT à la ligne « Autres opérations imposables ». Si elle oublie d'autoliquider, l'amende est de 5 % de la somme déductible, c'est-à-dire la TVA (CGI, article 1788 A).</p>
<h2>Et avec la facture électronique ?</h2>
<ul>
<li>Entre deux entreprises établies en France et assujetties à la TVA, la facture reste une <strong>facture électronique</strong> à partir du 1er septembre 2027 au plus tard pour le sous-traitant, y compris pour une opération autoliquidée.</li>
<li>Les <strong>données de paiement</strong> ne sont pas à transmettre pour les opérations autoliquidées (fiche 8, FAQ 10.1).</li>
<li>Le sous-traitant a donc intérêt à vérifier que sa plateforme ou son logiciel gère la mention « autoliquidation » avant septembre 2027.</li>
</ul>
<h2>Exemple chiffré (illustratif)</h2>
<div class="info"><p>Vous sous-traitez à une entreprise de maçonnerie pour 5 000 € HT. Votre facture indique 5 000 € HT et la mention « Auto-liquidation » : vous ne facturez pas de TVA. L'entreprise preneuse déclare 5 000 € HT en « autres opérations imposables », collecte la TVA et la déduit si elle y a droit.</p></div>
${sources("autoliq", "fiche8", "faq", "toutSavoir")}`
},
{
  slug: "avoir-facture-rectificative", nav: null, title: "Corriger ou annuler une facture : facture rectificative ou avoir",
  desc: "Avant émission, après émission, après paiement : la marche à suivre selon Service-Public, avec les cas de la facture électronique.",
  body: () => `
<h1>Corriger ou annuler une facture : rectificative ou avoir</h1>
${rep(`<p><strong>Tout dépend du moment.</strong> Avant l'émission, on corrige librement. Après l'émission et avant le paiement : facture rectificative. Après le paiement : facture d'avoir.</p>`)}
<table>
<thead><tr><th>Moment</th><th>Ce qu'il faut faire</th></tr></thead>
<tbody>
<tr><td>Avant l'émission</td><td>La facture peut être corrigée ou supprimée. Avec un logiciel, vérifiez avant de valider : la validation déclenche l'émission, et pour une facture électronique, la transmission au client.</td></tr>
<tr><td>Après l'émission, avant le paiement</td><td>Une facture <strong>rectificative</strong>, avec la mention « annule et remplace la facture n°… » et un <strong>nouveau numéro</strong>.</td></tr>
<tr><td>Après le paiement</td><td>La facture ne peut plus être modifiée ni remplacée : une facture d'<strong>avoir</strong>, avec son propre numéro.</td></tr>
</tbody></table>
<h2>À retenir</h2>
<ul>
<li>Ne refaites pas la facture avec le même numéro ou un autre : cela crée une incohérence entre la comptabilité du vendeur et celle du client, avec un risque de sanction en cas de contrôle fiscal.</li>
<li>L'avoir est un document comptable à part entière : numérotation chronologique, continue et unique. Vous pouvez utiliser la même série que les factures ou une série spécifique (exemple : F2026-001 et A2026-001).</li>
<li>Pour les opérations soumises à la facturation électronique, la facture rectificative est émise et transmise <strong>selon les mêmes modalités</strong> que la facture initiale.</li>
</ul>
<h2>Exemple chiffré (illustratif)</h2>
<div class="info"><p>Vous avez facturé 3 000 € HT au lieu de 2 400 € HT, et le client n'a pas encore payé : vous émettez une facture rectificative « annule et remplace la facture n°… », de 2 400 € HT, avec un nouveau numéro. Si le client avait déjà payé 3 000 €, vous émettez un avoir de 600 € HT (et la TVA correspondante si vous êtes redevable).</p></div>
${sources("toutSavoir", "faq")}`
},
{
  slug: "devis-bon-de-commande-facture", nav: null, title: "Devis, bon de commande, facture : lesquels sont concernés par la facture électronique ?",
  desc: "Seules les factures entrent dans le dispositif. Les devis et bons de commande restent échangés comme avant, mais ils servent de preuve en sous-traitance.",
  body: () => `
<h1>Devis, bon de commande, facture : quoi émettre, et lesquels sont concernés ?</h1>
${rep(`<p><strong>Seule la facture est concernée.</strong> Les documents autres que des factures ne sont pas dans le champ du dispositif et continuent à être échangés selon le mode choisi par l'entreprise (FAQ DGFiP, question 4.1).</p>`)}
<table>
<thead><tr><th>Document</th><th>Concerné par la facture électronique ?</th><th>À savoir</th></tr></thead>
<tbody>
<tr><td>Devis</td><td>Non</td><td>Document prévisionnel : il n'engage les parties qu'une fois accepté.</td></tr>
<tr><td>Bon de commande</td><td>Non</td><td>En sous-traitance, un bon de commande signé peut prouver le lien de sous-traitance pour l'autoliquidation.</td></tr>
<tr><td>Facture d'acompte</td><td>Oui, si c'est une facture à un client entreprise établie en France</td><td><a href="{{ROOT}}facture-acompte/">Facture d'acompte</a></td></tr>
<tr><td>Facture de situation, facture finale</td><td>Oui, dans les mêmes conditions</td><td><a href="{{ROOT}}situation-de-travaux/">Situation de travaux</a></td></tr>
<tr><td>Avoir, facture rectificative</td><td>Oui, mêmes modalités que la facture initiale</td><td><a href="{{ROOT}}avoir-facture-rectificative/">Avoir</a></td></tr>
<tr><td>Note ou facture à un particulier</td><td>Non (e-reporting)</td><td><a href="{{ROOT}}client-particulier/">Client particulier</a></td></tr>
</tbody></table>
<h2>À quoi sert le devis dans la facture électronique ?</h2>
<p>La DGFiP indique que si une facture reçue ne correspond pas aux termes du devis ou du contrat, le destinataire peut informer son fournisseur du litige via des statuts provisoires (FAQ 3.2). Un devis précis réduit donc les risques de contestation.</p>
${sources("faq", "toutSavoir", "autoliq")}`
},
{
  slug: "client-particulier", nav: null, title: "Client particulier : facture papier, note et e-reporting",
  desc: "Aucune facture électronique pour un particulier, mais des données de transaction à transmettre à partir du 1er septembre 2027 au plus tard : le chiffre d'affaires par jour.",
  body: () => `
<h1>Client particulier : facture papier et e-reporting</h1>
${rep(`<p><strong>Pour un client particulier, pas de facture électronique</strong> : vous pouvez continuer à lui remettre une facture ou une note papier, ou la lui envoyer par le canal de votre choix. En revanche, vous devez transmettre vos <strong>données de transaction</strong> à l'administration à partir du 1er septembre 2027 au plus tard.</p>`)}
<h2>Ce qui reste comme avant</h2>
<ul>
<li>Pour une <strong>prestation de services</strong> à un particulier, une note doit être remise si le montant dépasse <strong>25 € TTC</strong> ; en dessous, elle est facultative sauf demande du client.</li>
<li>La facture papier reste possible : la DGFiP donne l'exemple d'un coiffeur qui remet une facture à un client particulier.</li>
<li>Pour les ventes de biens à un particulier, la facture est obligatoire dans certains cas seulement (à la demande du client, ventes à distance, livraisons intracommunautaires exonérées).</li>
</ul>
<h2>Ce qui change : l'e-reporting</h2>
<p>Vous transmettez votre <strong>chiffre d'affaires réalisé par jour</strong> (réparti par taux de TVA si nécessaire). Aucune donnée personnelle n'est demandée ni transmise : seulement des données globalisées à la journée, pas opération par opération. La fréquence dépend de votre régime de TVA (tous les deux mois pour la franchise en base d'après la FAQ).</p>
<h2>Comment ?</h2>
<p>Par une plateforme agréée : saisie directe, ou transmission depuis un logiciel de caisse ou de facturation « solution compatible ». Vous n'avez pas forcément besoin d'un nouveau logiciel.</p>
<h2>Exemple (illustratif)</h2>
<div class="info"><p>Un artisan réalise ce jeudi 3 interventions chez des particuliers : 120 €, 80 € et 200 €. Pour l'e-reporting, c'est le total du jour, 400 € (par taux de TVA si nécessaire), qui est transmis, pas le détail des clients.</p></div>
<p>Page détaillée : <a href="{{ROOT}}e-reporting/">e-reporting</a>.</p>
${sources("toutSavoir", "fiche7", "faq", "fiche9")}`
},
{
  slug: "client-etranger", nav: null, title: "Client ou fournisseur à l'étranger : facture et e-reporting",
  desc: "Pas de facture électronique obligatoire pour un client établi hors de France, mais une partie des données de la facture doit être transmise (e-reporting). Les achats à l'étranger aussi.",
  body: () => `
<h1>Client ou fournisseur à l'étranger</h1>
${rep(`<p><strong>Pour un client professionnel établi hors de France, il n'y a pas d'obligation d'émettre une facture électronique, mais l'e-reporting s'applique</strong> : une partie des données de la facture est transmise à l'administration, facture par facture, par votre plateforme agréée.</p>`)}
<h2>Ce qui est concerné</h2>
<ul>
<li><strong>Ventes ou prestations</strong> à des clients assujettis établis dans l'Union européenne ou hors Union européenne.</li>
<li><strong>Achats</strong> de biens ou de services à des fournisseurs assujettis établis dans l'UE ou hors UE : par exemple un abonnement logiciel acheté auprès d'un éditeur étranger.</li>
<li>Exception : les <strong>importations de biens</strong> (déjà déclarées aux douanes).</li>
</ul>
<h2>Ce qui est transmis</h2>
<p>Une partie des données de la facture : les mêmes que pour la facture électronique, sauf le numéro de SIREN (fiche 7). La facture elle-même peut rester papier ou PDF : la DGFiP donne l'exemple d'une entreprise française qui facture une entreprise allemande.</p>
<h2>Particulier à l'étranger</h2>
<p>Un client particulier à l'étranger relève aussi de l'e-reporting : chiffre d'affaires par jour, comme pour les particuliers en France.</p>
<h2>Quand ?</h2>
<p>À partir du 1er septembre 2027 au plus tard pour les petites et micro-entreprises.</p>
<p class="info">Les opérations hors du champ de la TVA ou exonérées (articles 261 à 261 E du CGI) ne sont ni en facture électronique ni en e-reporting.</p>
${sources("faq", "fiche7", "toutSavoir")}`
},
{
  slug: "facture-refusee-ou-rejetee", nav: null, title: "Facture refusée ou rejetée : que faire ?",
  desc: "Un client peut refuser une facture électronique avec motivation. Statuts du cycle de vie, facture rectificative ou avoir : les règles de la DGFiP et de Service-Public.",
  body: () => `
<h1>Facture refusée ou rejetée : que faire ?</h1>
${rep(`<p><strong>Un destinataire peut refuser une facture électronique avec motivation</strong>, par exemple s'il n'en est pas le destinataire. Cette action est définitive et le fournisseur en est informé. Si la facture est contestée pour un autre motif (non conforme au devis, erreur), des statuts provisoires informent le fournisseur du litige (FAQ DGFiP, question 3.2).</p>`)}
<h2>Si votre client refuse votre facture</h2>
<ol>
<li>Lisez le motif affiché sur votre plateforme (le « statut » de la facture).</li>
<li>Si la facture comporte une erreur et n'est pas encore payée : émettez une facture <strong>rectificative</strong> « annule et remplace la facture n°… » avec un nouveau numéro, transmise selon les mêmes modalités.</li>
<li>Si elle a déjà été payée : une facture d'<strong>avoir</strong>.</li>
</ol>
<p>Voir <a href="{{ROOT}}avoir-facture-rectificative/">avoir et facture rectificative</a>.</p>
<h2>Le cycle de vie de la facture</h2>
<p>Vous suivez l'avancement de vos factures sur votre plateforme grâce à des « statuts ». Le statut « Encaissée » sert à transmettre les données de paiement lorsque la facture est payée (FAQ 10.3).</p>
${(`<div class="alerte"><strong>Ce que la documentation officielle ne détaille pas.</strong> La FAQ ne décrit pas la liste des causes de rejet technique d'une facture par une plateforme (format, mention manquante, destinataire introuvable). Ces motifs sont affichés par votre plateforme : demandez-lui la liste avant septembre 2027 et testez une première facture.</div>`)}
${sources("faq", "toutSavoir")}`
},
{
  slug: "mentions-obligatoires", nav: null, title: "Mentions obligatoires d'une facture en 2026-2027 : ce qui est nouveau",
  desc: "Quatre nouvelles mentions depuis le 1er septembre 2026, nouvelle formule pour la franchise en base de TVA, mention d'autoliquidation et assurance de l'artisan.",
  body: () => `
<h1>Mentions obligatoires d'une facture : ce qui est nouveau</h1>
${rep(`<p><strong>Quatre mentions sont obligatoires en plus, depuis le 1er septembre 2026</strong> : le SIREN du client ; la catégorie de l'opération (livraison de biens, prestation de services, ou les deux) ; l'option de paiement de la TVA sur les débits, le cas échéant ; l'adresse de livraison si elle diffère de l'adresse de facturation, le cas échéant (FAQ DGFiP, question 3.4).</p>`)}
<h2>Franchise en base de TVA : la mention change</h2>
<p>Depuis le 1er septembre 2026, la mention « TVA non applicable, art. 293 B du code général des impôts » doit être remplacée par « <strong>TVA non applicable, art. L. 223 et s. du code des impositions sur les biens et services (CIBS)</strong> » (recodification des règles de TVA). Une <strong>période de tolérance est admise jusqu'au 31 décembre 2027</strong> pendant laquelle la référence à l'article 293 B du CGI reste acceptée.</p>
<h2>Les mentions spécifiques qui nous concernent</h2>
<table>
<thead><tr><th>Situation</th><th>Mention</th></tr></thead>
<tbody>
<tr><td>Le client est redevable de la TVA (sous-traitance du bâtiment)</td><td>« Auto-liquidation »</td></tr>
<tr><td>Activité artisanale</td><td>Références du contrat d'assurance professionnelle, coordonnées de l'assureur et du garant, couverture géographique (Code de l'artisanat, art. L132-1 et R132-1)</td></tr>
<tr><td>Entrepreneur individuel</td><td>Nom et prénom précédés ou suivis de la mention « Entrepreneur individuel » ou « EI », adresse, numéro SIREN</td></tr>
<tr><td>Client particulier</td><td>Existence et durée de la garantie légale de conformité de 2 ans pour certains biens vendus (liste dans la fiche officielle)</td></tr>
<tr><td>Facture à un client professionnel en retard de paiement</td><td>Indemnité forfaitaire de 40 € pour frais de recouvrement (ne peut être réclamée qu'à un client professionnel), taux des pénalités de retard</td></tr>
</tbody></table>
<h2>Les mentions habituelles</h2>
<p>Date d'émission ; numéro unique dans une séquence chronologique continue ; date de la vente ou de la prestation (ou date de versement de l'acompte) ; identité du vendeur ; identité du client ; désignation, quantité et prix ; conditions de paiement (date de règlement, escompte, pénalités). La liste complète figure sur la fiche officielle de Service-Public.</p>
<p class="info">Avec une facture électronique, le logiciel attribue le numéro unique et intègre les mentions obligatoires, mais il reste indispensable de vérifier les informations avant validation (client, montant, TVA, date, numérotation).</p>
${sources("mentions", "toutSavoir", "faq")}`
},
{
  slug: "archivage", nav: null, title: "Archivage des factures : 10 ans, 6 ans et facture électronique",
  desc: "Durées de conservation des factures et documents fiscaux, et rôle de la plateforme agréée dans la conservation des factures électroniques.",
  body: () => `
<h1>Archiver ses factures : combien de temps, et où ?</h1>
${rep(`<p><strong>Les factures émises ou reçues doivent être conservées 10 ans</strong> (Code de commerce, article L123-22), comme les autres pièces comptables : livre et registre comptables, bon de commande, de livraison ou de réception. Pour les documents fiscaux, le délai est de <strong>6 ans</strong> (Livre des procédures fiscales, article L102 B).</p>`)}
<h2>Avec la facture électronique</h2>
<p>La facture électronique est émise, transmise, reçue et conservée par l'intermédiaire d'une plateforme agréée ou d'une solution compatible raccordée à une plateforme agréée. Lorsqu'un logiciel de facturation est utilisé, il assure sa conservation, attribue le numéro unique et intègre les mentions obligatoires.</p>
<h2>Les bonnes questions à poser à votre plateforme</h2>
<ol>
<li>Combien de temps vos factures restent-elles accessibles sur la plateforme, y compris si vous résiliez ?</li>
<li>Pouvez-vous exporter l'ensemble de vos factures (formats lisibles) ?</li>
<li>Qui conserve les factures que vous recevez de vos fournisseurs ?</li>
</ol>
<p class="info">La DGFiP ne fixe pas, dans la documentation grand public relue ici, d'obligation de durée propre à la plateforme : ce sont les durées légales ci-dessus qui s'appliquent à l'entreprise. Prévoyez votre propre sauvegarde de sécurité.</p>
${sources("toutSavoir", "faq")}`
},
{
  slug: "changer-de-plateforme", nav: null, title: "Changer de plateforme agréée : ce qui est possible et comment s'y prendre",
  desc: "Le changement de plateforme est possible à tout moment selon la DGFiP. Les vérifications à faire pour ne perdre ni factures ni suivi d'e-reporting.",
  body: () => `
<h1>Changer de plateforme agréée</h1>
${rep(`<p><strong>Un changement de plateforme agréée est possible à tout moment</strong>, et une entreprise peut choisir une ou plusieurs plateformes (FAQ DGFiP, question 2.1). Pour la réception, il faut signer un accord avec la nouvelle plateforme, désignée dans l'annuaire.</p>`)}
<h2>Avant de changer (conseils du site)</h2>
<ol>
<li><strong>Exportez</strong> vos factures émises et reçues de l'ancienne plateforme (durée légale de conservation : 10 ans pour les pièces comptables).</li>
<li>Notez les factures <strong>en cours</strong> (envoyées, non encaissées) pour continuer leur suivi.</li>
<li>Vérifiez que la nouvelle plateforme couvre aussi la <strong>réception</strong>, l'<strong>émission</strong> et l'<strong>e-reporting</strong>.</li>
<li>Gardez les deux en parallèle le temps de la transition : une entreprise peut avoir plusieurs plateformes.</li>
<li>Prévenez vos fournisseurs de la nouvelle désignation.</li>
</ol>
<h2>On peut séparer les usages</h2>
<p>La DGFiP précise qu'une entreprise peut faire un choix de plateforme distinct pour la facturation électronique et pour la transmission des données de transaction (FAQ 2.2).</p>
<p class="info">Le choix de la plateforme est « totalement libre » et relève d'une décision de gestion du chef d'entreprise (FAQ 2.1).</p>
${sources("faq", "toutSavoir", "liste")}`
}
];
