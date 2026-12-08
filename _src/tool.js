/* Outil « Suis-je prêt pour septembre 2027 ? »
   Tout se passe dans le navigateur : aucune donnée n'est envoyée, aucun cookie, aucun traceur.
   Les dates et règles viennent de la DGFiP (impots.gouv.fr). Les actions marquées « conseil » sont des recommandations du site, pas des obligations. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BureauTool = factory();
})(typeof self !== "undefined" ? self : this, function () {
  var SRC = {
    decouvre: { label: "impots.gouv.fr : Je découvre la facturation électronique", url: "https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique" },
    micro: { label: "DGFiP : dépliant « La facturation électronique, les microentreprises » (mai 2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/facturation-electronique---depliant-microentreprises.pdf" },
    faq: { label: "DGFiP : FAQ « Je découvre la facturation électronique » (version du 01/09/2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf" },
    liste: { label: "impots.gouv.fr : liste des plateformes agréées", url: "https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees" }
  };
  var DEADLINE_EMISSION = "2027-09-01";

  function daysUntil(todayISO) {
    var a = new Date(todayISO + "T00:00:00Z"), b = new Date(DEADLINE_EMISSION + "T00:00:00Z");
    return Math.round((b - a) / 86400000);
  }

  function evaluate(a, todayISO) {
    a = a || {};
    var clients = a.clients || {};
    var ob = [], act = [];

    // Obligations
    ob.push({
      titre: "Recevoir des factures électroniques : déjà obligatoire (depuis le 1er septembre 2026)",
      texte: "Toutes les entreprises, quelle que soit leur taille, doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026, même si elles n'émettent aucune facture (fournisseurs d'énergie, de téléphone, d'accès internet, etc.).",
      source: SRC.decouvre
    });
    if (a.tva === "franchise") {
      ob.push({
        titre: "La franchise en base de TVA ne vous dispense pas",
        texte: "Les micro-entrepreneurs sont concernés, qu'ils facturent ou non de la TVA, y compris ceux « assujettis non redevables » au titre de l'article 293 B du CGI.",
        source: SRC.micro
      });
    }
    if (clients.pro) {
      ob.push({
        titre: "Émettre des factures électroniques à vos clients professionnels établis en France : au plus tard le 1er septembre 2027",
        texte: "Une facture électronique n'est pas un PDF envoyé par e-mail : c'est un document structuré, transmis par une plateforme agréée. Les petites et micro-entreprises ont jusqu'au 1er septembre 2027 pour émettre.",
        source: SRC.decouvre
      });
    }
    if (clients.part) {
      ob.push({
        titre: "Clients particuliers : pas de facture électronique, mais des données de transaction (e-reporting) à partir du 1er septembre 2027",
        texte: "Pour les ventes et prestations à des personnes non assujetties à la TVA (particuliers, certaines associations), la DGFiP demande le chiffre d'affaires par jour (réparti par taux de TVA si nécessaire), sans donnée personnelle. La périodicité dépend de votre régime de TVA.",
        source: { label: "DGFiP : fiche 7, e-reporting de transaction (mise à jour octobre 2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-7_tpe_transmission-des-donnees-de-transaction.pdf" }
      });
    }
    if (clients.etr) {
      ob.push({
        titre: "Clients ou fournisseurs professionnels à l'étranger : pas de facture électronique, mais e-reporting",
        texte: "Pour les opérations avec des clients établis hors de France, il n'y a pas d'obligation d'émettre une facture électronique, mais une partie des données de la facture doit être transmise à l'administration (e-reporting, à partir du 1er septembre 2027).",
        source: SRC.faq
      });
    }
    if (a.sousTraitance) {
      ob.push({
        titre: "Sous-traitance du bâtiment avec autoliquidation",
        texte: "La facture entre professionnels établis en France reste une facture électronique. Pour les opérations en autoliquidation, la DGFiP précise que les données de paiement (e-reporting de paiement) ne sont pas à transmettre.",
        source: SRC.faq
      });
    }
    if (!clients.pro && !clients.part && !clients.etr) {
      ob.push({
        titre: "Aucun type de client sélectionné",
        texte: "Cochez au moins un type de client pour voir vos obligations d'émission et d'e-reporting. Dans tous les cas, la réception des factures est déjà obligatoire.",
        source: SRC.decouvre
      });
    }

    // Actions
    if (a.reception !== "oui") {
      act.push({
        urgence: "maintenant",
        titre: "Désigner une plateforme agréée pour la réception de vos factures",
        texte: "La réception est obligatoire depuis le 1er septembre 2026. La DGFiP indique que l'entreprise signe un accord avec la plateforme agréée choisie, désignée ensuite dans l'annuaire des destinataires. Le choix est libre et vous pouvez changer à tout moment.",
        source: SRC.faq
      });
    }
    if (a.outil === "aucun") {
      act.push({
        urgence: "avant 2027",
        titre: "Choisir une plateforme agréée",
        texte: "Sans logiciel de facturation, identifiez vos besoins puis comparez les offres de la liste officielle. La DGFiP note que certaines plateformes offrent un socle de services gratuit pour être en conformité ; vérifiez ce qui est inclus (émission, réception, e-reporting) et les plafonds.",
        source: SRC.micro
      });
    } else if (a.outil === "pa") {
      act.push({
        urgence: "avant 2027",
        titre: "Demander à votre éditeur ce qui est inclus",
        texte: "L'éditeur peut inclure la facture électronique avec ou sans surcoût selon son offre (DGFiP). Vérifiez : émission, réception, e-reporting, éventuel surcoût, et que son nom figure dans la liste officielle des plateformes agréées.",
        source: SRC.micro
      });
    } else if (a.outil === "nonpa") {
      act.push({
        urgence: "avant 2027",
        titre: "Vérifier que votre logiciel est une « solution compatible »",
        texte: "Si l'éditeur n'est pas plateforme agréée, il doit être une solution compatible, connectée à une plateforme agréée. Sinon, il faudra ajouter une plateforme ou changer d'outil.",
        source: SRC.micro
      });
    } else {
      act.push({
        urgence: "avant 2027",
        titre: "Savoir ce que votre outil actuel prévoit",
        texte: "Contactez l'éditeur de votre logiciel pour connaître son positionnement : plateforme agréée, solution compatible, ou rien de prévu.",
        source: SRC.decouvre
      });
    }
    if (a.pfChoisie !== "oui" && a.outil !== "pa" && a.outil !== "aucun") {
      /* l'action de choix est déjà couverte ci-dessus */
    }
    if (clients.part) {
      act.push({
        urgence: "avant 2027",
        titre: "Vérifier que votre outil gère l'e-reporting des ventes aux particuliers",
        texte: "Les données de transaction pourront être saisies sur la plateforme ou transmises depuis une solution compatible (logiciel de caisse, de facturation).",
        source: { label: "DGFiP : fiche 7", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-7_tpe_transmission-des-donnees-de-transaction.pdf" }
      });
    }
    if (clients.etr) {
      act.push({
        urgence: "avant 2027",
        titre: "Vérifier que votre outil gère l'e-reporting international",
        texte: "Concerne les opérations avec des clients ou fournisseurs établis dans l'Union européenne ou hors Union européenne (sauf importations de biens).",
        source: SRC.faq
      });
    }
    if (clients.pro) {
      act.push({
        urgence: "conseil",
        titre: "Faire un essai avant la date limite",
        texte: "Conseil du site, pas une obligation : émettez une première facture de test avec votre outil, avec le SIREN du client et les mentions ajoutées (SIREN du client, catégorie de l'opération, option TVA sur les débits le cas échéant, adresse de livraison si différente).",
        source: SRC.faq
      });
    }
    act.push({
      urgence: "conseil",
      titre: "Suivre l'actualité officielle de la réforme",
      texte: "Les règles sont mises à jour par la DGFiP. Contrôlez la liste des plateformes agréées et les pages officielles avant toute décision d'achat.",
      source: SRC.liste
    });

    return { obligations: ob, actions: act, joursAvantEmission: daysUntil(todayISO || new Date().toISOString().slice(0, 10)), sources: SRC };
  }

  function init(doc) {
    var form = doc.getElementById("outil-form");
    if (!form) return;
    var out = doc.getElementById("outil-resultat");
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var a = {
        tva: fd.get("tva") || "nsp",
        clients: { pro: fd.get("c_pro") === "on", part: fd.get("c_part") === "on", etr: fd.get("c_etr") === "on" },
        outil: fd.get("outil") || "nsp",
        pfChoisie: fd.get("pf") || "non",
        reception: fd.get("reception") || "nsp",
        sousTraitance: fd.get("sous") === "on"
      };
      var today = new Date();
      var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
      var r = evaluate(a, iso);
      var jours = r.joursAvantEmission;
      var html = "<h2>Votre résultat</h2>";
      html += jours > 0
        ? "<p class=\"compte\"><strong>" + jours + " jours</strong> avant le 1er septembre 2027, date limite d'émission pour les micro et petites entreprises.</p>"
        : "<p class=\"compte\">La date du 1er septembre 2027 est atteinte ou dépassée.</p>";
      html += "<h3>Ce qui vous concerne</h3><ul class=\"liste-cartes\">";
      r.obligations.forEach(function (o) {
        html += "<li><strong>" + esc(o.titre) + "</strong><p>" + esc(o.texte) + "</p><p class=\"src\">Source : <a href=\"" + esc(o.source.url) + "\" rel=\"noopener\">" + esc(o.source.label) + "</a></p></li>";
      });
      html += "</ul><h3>Vos actions</h3><ol class=\"liste-cartes\">";
      r.actions.forEach(function (x) {
        html += "<li><span class=\"badge badge-" + (x.urgence === "maintenant" ? "now" : x.urgence === "conseil" ? "tip" : "soon") + "\">" + esc(x.urgence) + "</span><strong>" + esc(x.titre) + "</strong><p>" + esc(x.texte) + "</p><p class=\"src\">Source : <a href=\"" + esc(x.source.url) + "\" rel=\"noopener\">" + esc(x.source.label) + "</a></p></li>";
      });
      html += "</ol><p class=\"avertissement\">Résultat indicatif, non contractuel : seules les pages officielles de l'administration font foi. Rien n'est envoyé : le calcul se fait dans votre navigateur.</p>";
      out.innerHTML = html;
      out.hidden = false;
      out.setAttribute("tabindex", "-1");
      out.focus();
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(document); });
    else init(document);
  }
  return { evaluate: evaluate, daysUntil: daysUntil, SRC: SRC };
});
