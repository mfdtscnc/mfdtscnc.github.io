/*
 * Übungs-Komponenten für alle Lektionen. Einbinden:
 *   <link rel="stylesheet" href="../assets/kurs.css">
 *   <script src="../assets/uebung.js" defer></script>
 *
 * Jede Aufgabe ist ein Element mit class="aufgabe" und einem Typ. Gewertet wird
 * immer der ERSTE Versuch (Abrufübung), danach darf verbessert werden.
 *
 * 1) Ankreuzen:
 *   <div class="aufgabe mc" data-id="W1">
 *     <p class="frage">…</p>
 *     <div class="optionen">
 *       <button data-richtig>…</button><button>…</button>
 *     </div>
 *     <p class="erklaerung">Wird nach der richtigen Antwort gezeigt.</p>
 *   </div>
 *   Die Optionen werden gemischt (außer bei data-fest).
 *
 * 2) Wörter markieren: Die gesuchten Wörter stehen im <mark>.
 *   <div class="aufgabe markieren" data-id="A1">
 *     <p class="frage">Markiere den Nebensatz.</p>
 *     <p class="satz">Wir gingen heim, <mark>weil es regnete</mark>.</p>
 *   </div>
 *
 * 3) Kommas setzen: Ein | direkt nach einem Wort bedeutet „hier gehört ein Komma hin“.
 *   <div class="aufgabe komma" data-id="B1">
 *     <p class="frage">Setze die Kommas.</p>
 *     <p class="satz">Ich weiß| dass du recht hast.</p>
 *   </div>
 *
 * 4) Selbst eintragen: data-loesung enthält die erlaubten Antworten, getrennt durch |.
 *    Groß-/Kleinschreibung zählt, Pünktchen (… oder ...) und Leerzeichen nicht.
 *   <div class="aufgabe eingabe" data-id="T1" data-loesung="hat … angemeldet">
 *     <p class="frage">Perfekt</p>
 *     <p class="satz">Waterman (anmelden) den Füller.</p>
 *     <p class="erklaerung">…</p>
 *   </div>
 *   Nach zwei falschen Versuchen erscheint „Lösung zeigen“.
 *   Optional data-muster: regulärer Ausdruck (ohne Groß/klein), der auch ganze
 *   Antwortsätze gelten lässt, z. B. data-muster="^\D*82([,.]0+)?\s*(kg)?\D*$"
 *   für „Um 82 kg schwerer“. Optional data-hinweis: eigener Text bei falscher Antwort
 *   (z. B. bei freien Sätzen, die nur über data-muster geprüft werden).
 *
 * 5) Zuordnen: Jeder Begriff bekommt eine der Kategorien aus data-kategorien.
 *   <div class="aufgabe zuordnen" data-id="Z1" data-kategorien="Ausgangsstoff|Produkt">
 *     <p class="frage">Ordne zu.</p>
 *     <ul class="paare">
 *       <li data-kategorie="Ausgangsstoff">Wasser</li>
 *       <li data-kategorie="Produkt">Sauerstoff</li>
 *     </ul>
 *   </div>
 *   Die Begriffe werden gemischt (außer bei data-fest).
 *
 * 6) Selbst erklären: freie Antwort schreiben, dann die Kernpunkte selbst abhaken.
 *   <div class="aufgabe selbst" data-id="S1" data-mindestens="2">
 *     <p class="frage">Nenne zwei Fehlerquellen.</p>
 *     <ul class="kernpunkte"><li>…</li><li>…</li><li>…</li></ul>
 *   </div>
 *   Richtig, wenn alle Kernpunkte abgehakt sind (bzw. mindestens data-mindestens).
 *   Optional data-saetze="5": Mindestzahl an Sätzen. Unter dem Feld steht ein Zähler,
 *   und „Fertig“ geht erst, wenn genug Sätze dastehen (seit Lektion 2 Erzählen).
 *   Mit data-text-senden geht der geschriebene Text nach dem Auswerten mit in den
 *   Rückkanal (Feld „texte“, Spalte texte_json), egal ob richtig oder nicht. Nur für
 *   Aufgaben, bei denen der Elternteil das ausdrücklich will (Erzählen, seit 28.11.2026).
 *   Stelle zeigen statt abhaken (seit Erzählen L7): <li data-beleg="Platzhalter">…</li>
 *   bekommt statt des Häkchens ein Feld, in das die passende Stelle aus dem eigenen
 *   Text kopiert wird. Erfüllt nur, wenn die Stelle wörtlich im Text steht (ohne Groß/
 *   klein, Leerzeichen und Art der Anführungszeichen) und, falls angegeben, zu
 *   data-beleg-muster passt (regulärer Ausdruck, ohne Groß/klein). data-beleg-hinweis
 *   erklärt, was nicht passt.
 *   Abgelehnte Belege gehen mit Grund in die Fehlernotiz, der eingetragene Text nur
 *   bei data-text-senden.
 *   Optional data-platzhalter: eigener Platzhaltertext im Schreibfeld (z. B. „1: …“).
 *
 * 7) Energiestufenmodell bauen: Elektronen mit + und − auf die Stufen setzen.
 *   <div class="aufgabe stufen" data-id="E1" data-loesung="2,8,1" data-stufen="4">
 *     <p class="frage">Zeichne das Energiestufenmodell von Natrium (Na, Ordnungszahl 11).</p>
 *   </div>
 *   data-stufen = wie viele Stufen angeboten werden (Standard 4). Leere Stufen
 *   oben zählen nicht. data-gesamt (optional) = erwartete Gesamtzahl für Hinweise,
 *   sonst die Summe aus data-loesung.
 *
 * 8) Auf Papier rechnen (seit Mathe 9 Lektion 2): Aufgabe auf dem Blatt rechnen, dann
 *    Musterlösung aufdecken und die Bewertungspunkte abhaken, die richtig dastehen.
 *   <div class="aufgabe papier" data-id="P1" data-mindestens="6">
 *     <p class="frage">Rechne a) bis e) auf Papier.</p>
 *     <div class="musterloesung">… beliebiges HTML …</div>
 *     <ul class="kernpunkte"><li>Bewertungspunkt (nur Text)</li>…</ul>
 *   </div>
 *   Musterlösung und Punkte sind per CSS versteckt, bis „Fertig gerechnet“ geklickt ist.
 *   Richtig ab data-mindestens Haken (Standard: alle). Gesendet wird, was fehlte.
 *
 * 9) Satzzeichen setzen (seit Erzählen Lektion 3, wörtliche Rede): Zwischen allen
 *    Wörtern (und vor dem ersten) ist eine Lücke. Antippen, dann Zeichen aus der
 *    Leiste wählen („ “ : , . ! ? und ⌫). {…} steht für die richtigen Zeichen an dieser
 *    Stelle, auch mehrere: {!“,}. Leerzeichen in {…} zählen nicht. Sind mehrere
 *    Lösungen richtig, mit | trennen: {.“|!“} (die erste wird bei „fehlt“ gezeigt).
 *   <div class="aufgabe satzzeichen" data-id="R1">
 *     <p class="satz">Paul flüsterte{:} {„}Da ist jemand{!“}</p>
 *   </div>
 *   Optional data-zeichen="„|“|:|,|.|!|?" (Auswahl in der Leiste). Satzzeichen, die nicht
 *   geübt werden, schreibt man einfach normal in den Text.
 *
 * Abkürzung (seit Mathe 9 Lektion 2): Kasten, der erscheint, wenn alle Aufgaben in
 *    data-wenn beim ersten Versuch richtig sind. „Überspringen“ nimmt die noch offenen
 *    Aufgaben aus data-ueberspringt aus der Zählung (gesamt sinkt, sie fehlen in
 *    "aufgaben") und scrollt zu data-ziel. Rechnet sie eine davon doch, zählt sie wieder.
 *   <div class="abkuerzung" data-wenn="Q1,Q2" data-ueberspringt="Q3,Q4,Q5" data-ziel="teil4">
 *     Optionaler Text (HTML) für den Kasten.
 *   </div>
 *
 * Fortschritt: <div id="fortschritt"></div> irgendwo auf der Seite zeigt den Stand
 * und bietet „Ergebnis kopieren“ an (zum Einfügen in den Chat mit Claude).
 *
 * Rückkanal: Ist RUECKKANAL_URL gesetzt, schickt die Seite das Ergebnis an die
 * Google-Apps-Script-Web-App des Elternteils (tools/rueckkanal/). Automatisch, sobald
 * alle Aufgaben bearbeitet sind, sonst per Knopf „Ergebnis senden“. Eine Sitzung läuft
 * vom ersten Öffnen bis „Von vorn anfangen“ (auch über Neuladen hinweg, siehe
 * Zwischenstand); erneutes Senden überschreibt dieselbe Zeile. Keine Namen, und
 * Freitexte aus „Selbst erklären“ werden nur bei data-text-senden gesendet. Leere URL = nur kopieren.
 *
 * Zwischenstand: Die Seite merkt sich den Stand im localStorage des Geräts
 * (Schlüssel "uebung:" + Pfad der Seite), damit nach Schließen oder Neuladen nichts
 * verloren geht. Gespeichert wird pro Aufgabe das Ergebnis des ersten Versuchs und
 * der sichtbare Stand (Eingaben und Versuche, gewählte Knöpfe, Markierungen/Kommas,
 * Elektronen, Text und Haken bei „Selbst erklären“), dazu Sitzung und ob schon
 * gesendet wurde. Beim Laden wird alles wiederhergestellt, oben erscheint
 * „Dein Zwischenstand wurde geladen“ mit „Von vorn anfangen“ (löscht den Stand, neue
 * Sitzung). Den Knopf gibt es auch im Fortschrittskasten. Ein vollständig gesendetes
 * Ergebnis wird nach dem Neuladen nicht noch einmal gesendet; war es noch nicht
 * gesendet (z. B. Tab zu früh geschlossen), geht es beim Laden raus. Ändert sich eine
 * Aufgabe im HTML, wird ihr alter Stand verworfen (Fingerabdruck pro Aufgabe).
 * Ohne localStorage (privates Fenster, gesperrt) läuft die Seite normal, nur ohne Speichern.
 */
(function () {
  "use strict";

  const RUECKKANAL_URL = "https://script.google.com/macros/s/AKfycbx4_N4TF2Xd5dlJfcv2tQGGk_aNxqKWhbXdrWDFbA5wIFj9hau9uhssixgMHruH2MpN/exec";

  const ergebnisse = new Map(); // id -> { ok: bool, notiz: string, senden: string }
  let aufgabenZahl = 0;
  const uebersprungen = new Set(); // per Abkürzung übersprungene Aufgaben (zählen nicht mit)
  function sollZahl() { return aufgabenZahl - uebersprungen.size; }

  // notizSenden: was in den Rückkanal geht, falls es sich von der Notiz zum Kopieren unterscheidet.
  function erfasse(id, ok, notiz, notizSenden) {
    if (!ergebnisse.has(id)) {
      if (uebersprungen.delete(id)) zeigeUebersprungen(); // doch gerechnet: zählt wieder mit
      ergebnisse.set(id, { ok, notiz: notiz || "", senden: notizSenden != null ? notizSenden : notiz || "" });
      rueckkanalGeaendert();
    }
    pruefeAbkuerzungen();
    zeigeFortschritt();
    merke();
  }

  /* ---------- Zwischenstand im localStorage ---------- */
  const SPEICHER_SCHLUESSEL = "uebung:" + location.pathname;
  const speicherer = new Map(); // id -> { fp, sichern(): Stand|null, laden(Stand): bool }
  let laedt = true;             // bis die Wiederherstellung fertig ist, wird nichts gespeichert
  let fertigGesendet = false;   // vollständiges Ergebnis kam beim Rückkanal an

  function speicherLesen() {
    try {
      const s = window.localStorage.getItem(SPEICHER_SCHLUESSEL);
      return s ? JSON.parse(s) : null;
    } catch (_) { return null; }
  }
  function speicherSchreiben(stand) {
    try { window.localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(stand)); } catch (_) { /* ohne Speicher weiter */ }
  }
  function speicherLoeschen() {
    try { window.localStorage.removeItem(SPEICHER_SCHLUESSEL); } catch (_) { /* egal */ }
  }

  function fingerabdruck(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  // Jede Aufgabe meldet sich hier an: sichern() liefert ihren sichtbaren Stand
  // (null = unberührt), laden(stand) spielt ihn wieder ein.
  function registriere(aufgabe, sichern, laden) {
    speicherer.set(aufgabe.dataset.id, { fp: aufgabe.dataset.fp || "", sichern, laden });
  }

  function merke() {
    if (laedt) return;
    const aufgaben = {};
    let etwas = false;
    speicherer.forEach((s, id) => {
      let ui = null;
      try { ui = s.sichern(); } catch (_) { ui = null; }
      const erg = ergebnisse.get(id) || null;
      if (ui || erg) { aufgaben[id] = { fp: s.fp, ui, erg }; etwas = true; }
    });
    if (!etwas && !schonGesendet) { speicherLoeschen(); return; }
    speicherSchreiben({ v: 1, sitzung, schonGesendet, fertigGesendet, aufgaben });
  }

  function wiederherstellen() {
    const st = speicherLesen();
    let geladen = false, verworfen = false;
    if (st && st.v === 1 && st.aufgaben && typeof st.aufgaben === "object") {
      if (typeof st.sitzung === "string" && st.sitzung) sitzung = st.sitzung;
      schonGesendet = !!st.schonGesendet;
      fertigGesendet = !!st.fertigGesendet;
      Object.keys(st.aufgaben).forEach((id) => {
        const a = st.aufgaben[id], s = speicherer.get(id);
        if (!s || !a || a.fp !== s.fp) { verworfen = true; return; }
        const e = a.erg;
        if (e && typeof e.ok === "boolean") {
          ergebnisse.set(id, { ok: e.ok, notiz: String(e.notiz || ""), senden: String(e.senden || "") });
          geladen = true;
        }
        if (a.ui) {
          try { s.laden(a.ui); geladen = true; } catch (_) { /* Stand passt nicht mehr, Aufgabe bleibt offen */ }
        }
      });
      if (verworfen) fertigGesendet = false; // Seite wurde geändert: neues Ergebnis darf wieder raus
    }
    laedt = false;
    if (geladen) zeigeZwischenstandHinweis();
    pruefeAbkuerzungen();
    const allesFertig = aufgabenZahl > 0 && ergebnisse.size >= sollZahl();
    if (RUECKKANAL_URL && allesFertig && fertigGesendet) setzeSendeStatus("ok", "Gesendet ✓");
    else if (allesFertig) rueckkanalGeaendert(); // fertig, aber noch nicht angekommen: jetzt senden
    zeigeFortschritt();
    merke();
  }

  function vonVorn() {
    if (!window.confirm("Wirklich alles löschen und die Lektion von vorn anfangen?")) return;
    clearTimeout(senderTimer);
    laedt = true;
    speicherLoeschen();
    location.reload();
  }

  function vonVornKnopf() {
    const b = el("button", "von-vorn", "Von vorn anfangen");
    b.type = "button";
    b.addEventListener("click", vonVorn);
    return b;
  }

  function zeigeZwischenstandHinweis() {
    const box = el("div", "zwischenstand");
    box.setAttribute("role", "status");
    box.appendChild(el("span", "", "Dein Zwischenstand wurde geladen. Du machst da weiter, wo du aufgehört hast."));
    box.appendChild(vonVornKnopf());
    const main = document.querySelector("main") || document.body;
    const h1 = main.querySelector("h1");
    const nach = h1 && h1.nextElementSibling && h1.nextElementSibling.classList.contains("untertitel") ? h1.nextElementSibling : h1;
    if (nach) nach.after(box);
    else main.prepend(box);
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function mischen(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function rueckmeldung(aufgabe) {
    let r = aufgabe.querySelector(".rueckmeldung");
    if (!r) {
      r = el("p", "rueckmeldung");
      r.setAttribute("aria-live", "polite");
      const erkl = aufgabe.querySelector(".erklaerung");
      aufgabe.insertBefore(r, erkl || null);
    }
    return r;
  }

  function nummeriere(aufgabe) {
    const frage = aufgabe.querySelector(".frage");
    if (frage && aufgabe.dataset.id && !frage.querySelector(".nummer")) {
      frage.prepend(el("span", "nummer", aufgabe.dataset.id));
    }
  }

  /* ---------- 1) Ankreuzen ---------- */
  function initMC(aufgabe) {
    const box = aufgabe.querySelector(".optionen");
    const knoepfe = Array.from(box.querySelectorAll("button"));
    if (!aufgabe.hasAttribute("data-fest")) mischen(knoepfe).forEach((b) => box.appendChild(b));
    const r = rueckmeldung(aufgabe);
    const gewaehlt = []; // Texte der geklickten Knöpfe, in Reihenfolge
    registriere(aufgabe,
      () => (gewaehlt.length ? { gewaehlt: gewaehlt.slice() } : null),
      (st) => (st.gewaehlt || []).forEach((t) => {
        const b = knoepfe.find((k) => k.textContent.trim() === t);
        if (b && !b.disabled) b.click();
      }));
    knoepfe.forEach((b) => {
      b.type = "button";
      b.addEventListener("click", () => {
        const id = aufgabe.dataset.id;
        gewaehlt.push(b.textContent.trim());
        if (b.hasAttribute("data-richtig")) {
          b.classList.add("richtig");
          knoepfe.forEach((k) => (k.disabled = true));
          aufgabe.classList.add("geloest");
          r.className = "rueckmeldung ok";
          r.textContent = "Richtig!";
          erfasse(id, true);
        } else {
          b.classList.add("falsch");
          b.disabled = true;
          r.className = "rueckmeldung nein";
          r.textContent = "Nicht ganz. Lies noch einmal genau und probier es nochmal.";
          erfasse(id, false, "gewählt: „" + b.textContent.trim() + "“");
        }
        merke();
      });
    });
  }

  /* ---------- Zerlegen in Wörter und Satzzeichen ---------- */
  const VORNE = /^[„"‚'(»]+/;
  const HINTEN = /[,.;:!?"“‘'»)]+$/;

  function zerlege(text, soll, ziel, woerter) {
    text.split(/(\s+)/).forEach((stueck) => {
      if (!stueck) return;
      if (/^\s+$/.test(stueck)) { ziel.appendChild(document.createTextNode(" ")); return; }
      let kern = stueck;
      const vorne = (kern.match(VORNE) || [""])[0];
      kern = kern.slice(vorne.length);
      const hinten = (kern.match(HINTEN) || [""])[0];
      kern = kern.slice(0, kern.length - hinten.length);
      if (vorne) ziel.appendChild(el("span", "zeichen", vorne));
      if (kern) {
        const b = el("button", "wort", kern);
        b.type = "button";
        b.dataset.soll = soll ? "1" : "0";
        ziel.appendChild(b);
        woerter.push(b);
      }
      if (hinten) ziel.appendChild(el("span", "zeichen", hinten));
    });
  }

  /* ---------- 2) Wörter markieren ---------- */
  function initMarkieren(aufgabe) {
    const satz = aufgabe.querySelector(".satz");
    const quelle = Array.from(satz.childNodes);
    satz.textContent = "";
    const woerter = [];
    quelle.forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) zerlege(n.textContent, false, satz, woerter);
      else if (n.nodeName === "MARK") zerlege(n.textContent, true, satz, woerter);
      else zerlege(n.textContent, false, satz, woerter);
    });

    const r = rueckmeldung(aufgabe);
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    aufgabe.insertBefore(knopf, r);

    function aufraeumen() {
      woerter.forEach((w) => w.classList.remove("treffer", "zuviel", "fehlt"));
      r.textContent = "";
    }

    let geprueft = false; // Stand seit dem letzten Prüfen unverändert
    registriere(aufgabe,
      () => {
        const an = woerter.map((w, i) => (w.classList.contains("an") ? i : -1)).filter((i) => i >= 0);
        return an.length || geprueft ? { an, geprueft } : null;
      },
      (st) => {
        (st.an || []).forEach((i) => { if (woerter[i]) woerter[i].click(); });
        if (st.geprueft) knopf.click();
      });

    woerter.forEach((w) => {
      w.setAttribute("aria-pressed", "false");
      w.addEventListener("click", () => {
        if (aufgabe.classList.contains("geloest")) return;
        aufraeumen();
        w.classList.toggle("an");
        w.setAttribute("aria-pressed", String(w.classList.contains("an")));
        geprueft = false;
        merke();
      });
    });

    knopf.addEventListener("click", () => {
      geprueft = true;
      aufraeumen();
      let fehlt = 0, zuviel = 0;
      woerter.forEach((w) => {
        const an = w.classList.contains("an"), soll = w.dataset.soll === "1";
        if (an && soll) w.classList.add("treffer");
        else if (an && !soll) { w.classList.add("zuviel"); zuviel++; }
        else if (!an && soll) { w.classList.add("fehlt"); fehlt++; }
      });
      const markiert = woerter.filter((w) => w.classList.contains("an")).map((w) => w.textContent).join(" ");
      if (!fehlt && !zuviel) {
        aufgabe.classList.add("geloest");
        knopf.disabled = true;
        r.className = "rueckmeldung ok";
        r.textContent = "Genau richtig!";
        erfasse(aufgabe.dataset.id, true);
      } else {
        const teile = [];
        if (fehlt) teile.push(fehlt === 1 ? "1 Wort fehlt (gestrichelt)" : fehlt + " Wörter fehlen (gestrichelt)");
        if (zuviel) teile.push(zuviel === 1 ? "1 Wort ist zu viel (durchgestrichen)" : zuviel + " Wörter sind zu viel (durchgestrichen)");
        r.className = "rueckmeldung nein";
        r.textContent = teile.join(", ") + ". Verbessere und prüfe nochmal.";
        erfasse(aufgabe.dataset.id, false, "markiert: „" + (markiert || "nichts") + "“");
      }
      merke();
    });
  }

  /* ---------- 3) Kommas setzen ---------- */
  function initKomma(aufgabe) {
    const satz = aufgabe.querySelector(".satz");
    const stuecke = satz.textContent.trim().split(/\s+/);
    satz.textContent = "";
    const luecken = [];
    stuecke.forEach((st, i) => {
      const soll = st.endsWith("|");
      const wort = soll ? st.slice(0, -1) : st;
      satz.appendChild(document.createTextNode(wort));
      const letztes = i === stuecke.length - 1;
      const satzende = /[.!?:]["“]?$/.test(wort);
      if (!letztes && !satzende) {
        const l = el("button", "luecke");
        l.type = "button";
        l.dataset.soll = soll ? "1" : "0";
        l.dataset.nach = wort;
        l.setAttribute("aria-label", "Komma nach „" + wort + "“");
        l.setAttribute("aria-pressed", "false");
        satz.appendChild(l);
        luecken.push(l);
      }
      if (!letztes) satz.appendChild(document.createTextNode(" "));
    });

    const r = rueckmeldung(aufgabe);
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    aufgabe.insertBefore(knopf, r);

    function aufraeumen() {
      luecken.forEach((l) => {
        l.classList.remove("treffer", "zuviel", "fehlt");
        l.textContent = l.classList.contains("an") ? "," : "";
      });
      r.textContent = "";
    }

    let geprueft = false;
    registriere(aufgabe,
      () => {
        const an = luecken.map((l, i) => (l.classList.contains("an") ? i : -1)).filter((i) => i >= 0);
        return an.length || geprueft ? { an, geprueft } : null;
      },
      (st) => {
        (st.an || []).forEach((i) => { if (luecken[i]) luecken[i].click(); });
        if (st.geprueft) knopf.click();
      });

    luecken.forEach((l) => {
      l.addEventListener("click", () => {
        if (aufgabe.classList.contains("geloest")) return;
        aufraeumen();
        l.classList.toggle("an");
        l.textContent = l.classList.contains("an") ? "," : "";
        l.setAttribute("aria-pressed", String(l.classList.contains("an")));
        geprueft = false;
        merke();
      });
    });

    knopf.addEventListener("click", () => {
      geprueft = true;
      aufraeumen();
      const fehlend = [], zuviel = [];
      luecken.forEach((l) => {
        const an = l.classList.contains("an"), soll = l.dataset.soll === "1";
        if (an && soll) l.classList.add("treffer");
        else if (an && !soll) { l.classList.add("zuviel"); zuviel.push(l.dataset.nach); }
        else if (!an && soll) { l.classList.add("fehlt"); l.textContent = ","; fehlend.push(l.dataset.nach); }
      });
      if (!fehlend.length && !zuviel.length) {
        aufgabe.classList.add("geloest");
        knopf.disabled = true;
        r.className = "rueckmeldung ok";
        r.textContent = "Alle Kommas sitzen!";
        erfasse(aufgabe.dataset.id, true);
      } else {
        const teile = [];
        if (fehlend.length) teile.push(fehlend.length === 1 ? "1 Komma fehlt (gestrichelt)" : fehlend.length + " Kommas fehlen (gestrichelt)");
        if (zuviel.length) teile.push(zuviel.length === 1 ? "1 Komma ist zu viel (rot)" : zuviel.length + " Kommas sind zu viel (rot)");
        r.className = "rueckmeldung nein";
        r.textContent = teile.join(", ") + ". Verbessere und prüfe nochmal.";
        const notiz = [];
        if (fehlend.length) notiz.push("fehlte nach: " + fehlend.join(", "));
        if (zuviel.length) notiz.push("zu viel nach: " + zuviel.join(", "));
        erfasse(aufgabe.dataset.id, false, notiz.join("; "));
      }
      merke();
    });
  }

  /* ---------- 9) Satzzeichen setzen ---------- */
  function initSatzzeichen(aufgabe) {
    const satz = aufgabe.querySelector(".satz");
    const ohneLeer = (t) => t.replace(/\s+/g, "");
    const woerter = [];
    // Pro Lücke eine Liste erlaubter Lösungen; {.“|!“} = zwei richtige Möglichkeiten
    const varianten = (t) => (t == null ? [""] : t.split("|").map(ohneLeer));
    const verbinde = (a, b) => a.flatMap((x) => b.map((y) => x + y));
    const soll = [[""]]; // Lücke 0 vor dem ersten Wort, Lücke i nach Wort i-1
    satz.textContent.trim().split(/\s+/).forEach((st) => {
      const m = st.match(/^(?:\{([^}]*)\})?(.*?)(?:\{([^}]*)\})?$/);
      soll[soll.length - 1] = verbinde(soll[soll.length - 1], varianten(m[1]));
      woerter.push(m[2]);
      soll.push(varianten(m[3]));
    });
    const zeichen = (aufgabe.dataset.zeichen || "„|“|:|,|.|!|?").split("|");
    satz.textContent = "";
    const luecken = soll.map((s, i) => {
      const l = el("button", "luecke zz");
      l.type = "button";
      l.dataset.soll = s[0];
      l.dataset.nach = i === 0 ? "(Anfang)" : woerter[i - 1];
      l.setAttribute("aria-label", i === 0 ? "Zeichen vor „" + woerter[0] + "“" : "Zeichen nach „" + woerter[i - 1] + "“");
      return l;
    });
    const inhalt = soll.map(() => "");
    luecken.forEach((l, i) => {
      satz.appendChild(l);
      if (i < woerter.length) satz.appendChild(document.createTextNode(woerter[i]));
    });

    // Anzeige: schließende Zeichen am Wort, dann Leerzeichen, dann „ am nächsten Wort
    function anzeige(i, t) {
      const letzte = i === luecken.length - 1;
      const vorne = i === 0;
      if (vorne) return t;
      const k = t.lastIndexOf("„");
      const links = k >= 0 ? t.slice(0, k) : t;
      const rechts = k >= 0 ? t.slice(k) : "";
      return letzte ? t : links + " " + rechts;
    }
    function zeichne(i) {
      const l = luecken[i];
      l.textContent = anzeige(i, inhalt[i]);
      l.classList.toggle("an", inhalt[i] !== "");
    }
    luecken.forEach((_, i) => zeichne(i));

    const leiste = el("div", "zeichen-leiste");
    leiste.setAttribute("role", "toolbar");
    leiste.setAttribute("aria-label", "Satzzeichen");
    const hinweis = el("span", "klein", "Tippe zuerst auf eine Lücke im Satz.");
    let aktiv = -1;
    function aktiviere(i) {
      if (aktiv >= 0) luecken[aktiv].classList.remove("aktiv");
      aktiv = i;
      if (i >= 0) luecken[i].classList.add("aktiv");
      hinweis.textContent = i >= 0 ? "" : "Tippe zuerst auf eine Lücke im Satz.";
    }
    function aendere(i, neu) {
      inhalt[i] = neu;
      aufraeumen();
      zeichne(i);
      geprueft = false;
      merke();
    }
    zeichen.forEach((z) => {
      const b = el("button", "zz-knopf", z);
      b.type = "button";
      b.addEventListener("click", () => {
        if (aufgabe.classList.contains("geloest")) return;
        if (aktiv < 0) { hinweis.textContent = "Tippe zuerst auf eine Lücke im Satz."; return; }
        aendere(aktiv, inhalt[aktiv] + z);
      });
      leiste.appendChild(b);
    });
    const weg = el("button", "zz-knopf weg", "⌫");
    weg.type = "button";
    weg.setAttribute("aria-label", "Letztes Zeichen löschen");
    weg.addEventListener("click", () => {
      if (aufgabe.classList.contains("geloest") || aktiv < 0) return;
      aendere(aktiv, inhalt[aktiv].slice(0, -1));
    });
    leiste.append(weg, hinweis);
    satz.after(leiste);

    const r = rueckmeldung(aufgabe);
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    aufgabe.insertBefore(knopf, r);

    function aufraeumen() {
      luecken.forEach((l, i) => { l.classList.remove("treffer", "zuviel", "fehlt"); zeichne(i); });
      r.textContent = "";
    }

    let geprueft = false;
    registriere(aufgabe,
      () => (inhalt.some((t) => t) || geprueft ? { inhalt: inhalt.slice(), geprueft } : null),
      (st) => {
        (st.inhalt || []).forEach((t, i) => { if (i < inhalt.length) { inhalt[i] = String(t); zeichne(i); } });
        if (st.geprueft) knopf.click();
      });

    luecken.forEach((l, i) => {
      l.addEventListener("click", () => {
        if (aufgabe.classList.contains("geloest")) return;
        aktiviere(i);
      });
    });

    knopf.addEventListener("click", () => {
      geprueft = true;
      aufraeumen();
      const fehler = [];
      let fehlt = 0, falsch = 0;
      luecken.forEach((l, i) => {
        const ist = inhalt[i], erlaubt = soll[i], s = erlaubt[0];
        if (erlaubt.includes(ist)) { if (ist) l.classList.add("treffer"); return; }
        if (!ist) { fehlt++; l.classList.add("fehlt"); l.textContent = anzeige(i, s); }
        else { falsch++; l.classList.add("zuviel"); }
        fehler.push(l.dataset.nach + ": " + (ist || "nichts") + " statt " + erlaubt.map((x) => x || "nichts").join(" oder "));
      });
      if (!fehler.length) {
        aufgabe.classList.add("geloest");
        knopf.disabled = true;
        aktiviere(-1);
        hinweis.textContent = "";
        r.className = "rueckmeldung ok";
        r.textContent = "Alle Zeichen sitzen!";
        erfasse(aufgabe.dataset.id, true);
      } else {
        const teile = [];
        if (fehlt) teile.push(fehlt === 1 ? "1 Stelle fehlt (gestrichelt, die Lösung steht drin)" : fehlt + " Stellen fehlen (gestrichelt, die Lösung steht drin)");
        if (falsch) teile.push(falsch === 1 ? "1 Stelle ist falsch (rot)" : falsch + " Stellen sind falsch (rot)");
        r.className = "rueckmeldung nein";
        r.textContent = teile.join(", ") + ". Verbessere mit ⌫ und prüfe nochmal.";
        erfasse(aufgabe.dataset.id, false, fehler.join("; "));
      }
      merke();
    });
  }

  /* ---------- 4) Selbst eintragen ---------- */
  function normalisiere(s) {
    // ’ ‘ ´ ` (Handy- und Mac-Tastaturen) zählen wie ' (Englisch: isn't, don't)
    return s.replace(/[’‘´`]/g, "'").replace(/…|\.\.\./g, " ").replace(/[.!?]+\s*$/, "").replace(/\s+/g, " ").trim();
  }

  function initEingabe(aufgabe) {
    const loesungen = aufgabe.dataset.loesung.split("|").map(normalisiere);
    const zeile = el("div", "eingabe-zeile");
    const feld = el("input");
    feld.type = "text";
    feld.autocomplete = "off";
    feld.spellcheck = false;
    feld.setAttribute("autocapitalize", "off");
    feld.setAttribute("aria-label", "Deine Antwort");
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    zeile.append(feld, knopf);
    const r = rueckmeldung(aufgabe);
    aufgabe.insertBefore(zeile, r);
    let fehlversuche = 0;
    const versuche = []; // geprüfte Antworten, in Reihenfolge
    let gezeigt = false;  // „Lösung zeigen“ benutzt
    registriere(aufgabe,
      () => (versuche.length || gezeigt || feld.value ? { versuche: versuche.slice(), gezeigt, wert: feld.value } : null),
      (st) => {
        (st.versuche || []).forEach((v) => { feld.value = String(v); pruefen(); });
        if (st.gezeigt) { const z = aufgabe.querySelector(".zeige-loesung"); if (z) z.click(); }
        if (!aufgabe.classList.contains("geloest")) feld.value = String(st.wert || "");
      });

    function loesen(text) {
      aufgabe.classList.add("geloest");
      feld.disabled = true;
      knopf.disabled = true;
      r.className = "rueckmeldung ok";
      r.textContent = text;
      const zeige = aufgabe.querySelector(".zeige-loesung");
      if (zeige) zeige.remove();
    }

    function pruefen() {
      const antwort = normalisiere(feld.value);
      if (!antwort || aufgabe.classList.contains("geloest")) return;
      versuche.push(feld.value);
      const muster = aufgabe.dataset.muster && new RegExp(aufgabe.dataset.muster, "i");
      if (loesungen.includes(antwort) || (muster && muster.test(feld.value.trim()))) {
        loesen("Richtig!");
        erfasse(aufgabe.dataset.id, true);
        merke();
        return;
      }
      fehlversuche++;
      erfasse(aufgabe.dataset.id, false, "geschrieben: „" + feld.value.trim() + "“");
      const kleinGleich = loesungen.some((l) => l.toLowerCase() === antwort.toLowerCase());
      r.className = "rueckmeldung nein";
      r.textContent = kleinGleich
        ? "Fast! Achte auf die Groß- und Kleinschreibung."
        : aufgabe.dataset.hinweis || "Nicht ganz. Geh es noch einmal Schritt für Schritt durch und probier es nochmal.";
      if (fehlversuche >= 2 && !aufgabe.querySelector(".zeige-loesung")) {
        const zeige = el("button", "zeige-loesung", "Lösung zeigen");
        zeige.type = "button";
        zeige.addEventListener("click", () => {
          feld.value = aufgabe.dataset.loesung.split("|")[0];
          gezeigt = true;
          loesen("Die Lösung steht jetzt im Feld. Schreib sie einmal auf ein Blatt ab, dann bleibt sie hängen.");
          merke();
        });
        zeile.appendChild(zeige);
      }
      merke();
    }

    knopf.addEventListener("click", pruefen);
    feld.addEventListener("keydown", (e) => { if (e.key === "Enter") pruefen(); });
    feld.addEventListener("input", merke);
  }

  /* ---------- 5) Zuordnen ---------- */
  function initZuordnen(aufgabe) {
    let geprueft = false;
    const kategorien = aufgabe.dataset.kategorien.split("|");
    const liste = aufgabe.querySelector(".paare");
    const zeilen = Array.from(liste.querySelectorAll("li"));
    if (!aufgabe.hasAttribute("data-fest")) mischen(zeilen).forEach((z) => liste.appendChild(z));
    zeilen.forEach((z) => {
      const begriff = z.textContent.trim();
      z.textContent = "";
      z.dataset.begriff = begriff;
      z.appendChild(el("span", "begriff", begriff));
      const wahl = el("span", "wahl");
      wahl.setAttribute("role", "group");
      wahl.setAttribute("aria-label", begriff);
      kategorien.forEach((k) => {
        const b = el("button", "", k);
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => {
          if (aufgabe.classList.contains("geloest")) return;
          z.classList.remove("ok", "nein");
          r.textContent = "";
          wahl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          z.dataset.gewaehlt = k;
          geprueft = false;
          merke();
        });
        wahl.appendChild(b);
      });
      z.appendChild(wahl);
    });

    const r = rueckmeldung(aufgabe);
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    aufgabe.insertBefore(knopf, r);

    registriere(aufgabe,
      () => {
        const wahl = {};
        zeilen.forEach((z) => { if (z.dataset.gewaehlt) wahl[z.dataset.begriff] = z.dataset.gewaehlt; });
        return Object.keys(wahl).length || geprueft ? { wahl, geprueft } : null;
      },
      (st) => {
        const wahl = st.wahl || {};
        zeilen.forEach((z) => {
          const k = wahl[z.dataset.begriff];
          if (!k) return;
          const b = Array.from(z.querySelectorAll(".wahl button")).find((x) => x.textContent === k);
          if (b) b.click();
        });
        if (st.geprueft) knopf.click();
      });

    knopf.addEventListener("click", () => {
      const offen = zeilen.filter((z) => !z.dataset.gewaehlt);
      if (offen.length) {
        r.className = "rueckmeldung nein";
        r.textContent = "Ordne zuerst alle Begriffe zu (noch " + offen.length + " offen).";
        return;
      }
      const falsch = [];
      zeilen.forEach((z) => {
        const ok = z.dataset.gewaehlt === z.dataset.kategorie;
        z.classList.toggle("ok", ok);
        z.classList.toggle("nein", !ok);
        if (!ok) falsch.push(z.dataset.begriff + " → " + z.dataset.gewaehlt);
      });
      geprueft = true;
      if (!falsch.length) {
        aufgabe.classList.add("geloest");
        knopf.disabled = true;
        r.className = "rueckmeldung ok";
        r.textContent = "Alles richtig zugeordnet!";
        erfasse(aufgabe.dataset.id, true);
      } else {
        r.className = "rueckmeldung nein";
        r.textContent = (falsch.length === 1 ? "1 Begriff ist" : falsch.length + " Begriffe sind") +
          " falsch zugeordnet (rot). Verbessere und prüfe nochmal.";
        erfasse(aufgabe.dataset.id, false, falsch.join(", "));
      }
      merke();
    });
  }

  /* ---------- 6) Selbst erklären ---------- */
  function initSelbst(aufgabe) {
    const kern = aufgabe.querySelector(".kernpunkte");
    const punkte = Array.from(kern.querySelectorAll("li"));
    const mindestens = Number(aufgabe.dataset.mindestens) || punkte.length;
    kern.hidden = true;

    const feld = el("textarea");
    feld.rows = 3;
    feld.setAttribute("aria-label", "Deine Antwort");
    feld.placeholder = aufgabe.dataset.platzhalter || "Schreib deine Antwort in ganzen Sätzen.";
    const zeige = el("button", "pruefen", "Fertig – Lösung zeigen");
    zeige.type = "button";
    const r = rueckmeldung(aufgabe);
    aufgabe.insertBefore(feld, kern);
    // Optional data-saetze: Mindestzahl an Sätzen, mit Zähler unter dem Feld.
    const saetzeSoll = Number(aufgabe.dataset.saetze) || 0;
    // „Hörst du das?“, flüsterte Lena. zählt als ein Satz (Zeichen vor „“, …“ nicht mitzählen).
    const zaehleSaetze = (t) => (t.match(/[.!?…]+(?=\s|$)|[.!?…]+[“”"«»](?!\s*,)/g) || []).length;
    let aktualisiere = () => {};
    if (saetzeSoll) {
      feld.rows = 6;
      const zaehler = el("p", "klein");
      aktualisiere = () => {
        const n = zaehleSaetze(feld.value.trim());
        zaehler.textContent = "Sätze: " + n + " von mindestens " + saetzeSoll + (n >= saetzeSoll ? " ✓" : "");
      };
      feld.addEventListener("input", aktualisiere);
      aktualisiere();
      aufgabe.insertBefore(zaehler, kern);
    }
    aufgabe.insertBefore(zeige, kern);

    const mitBeleg = punkte.some((p) => p.hasAttribute("data-beleg"));
    const anleitung = el("p", "klein",
      mitBeleg
        ? "Zeig die Stelle: Kopiere den passenden Satz oder das Wort aus deinem Text in das Feld darunter. Es zählt nur, was wirklich in deinem Text steht."
        : mindestens < punkte.length
        ? "Hake ab, was in deiner Antwort vorkommt. Du brauchst mindestens " + mindestens + "."
        : "Hake ab, was in deiner Antwort vorkommt. Sei ehrlich zu dir!");
    const gleich = (t) => String(t).replace(/[„“”"«»]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
    const kaesten = punkte.map((p) => {
      if (p.hasAttribute("data-beleg")) {
        const label = el("label", "beleg");
        label.appendChild(el("span", "", p.textContent.trim()));
        p.textContent = "";
        const beleg = el("input");
        beleg.type = "text";
        beleg.autocomplete = "off";
        beleg.spellcheck = false;
        beleg.setAttribute("autocapitalize", "off");
        beleg.placeholder = p.dataset.beleg || "Kopiere die Stelle aus deinem Text hierher";
        label.appendChild(beleg);
        p.appendChild(label);
        return beleg;
      }
      const label = el("label");
      const kasten = el("input");
      kasten.type = "checkbox";
      label.appendChild(kasten);
      label.appendChild(document.createTextNode(" " + p.textContent.trim()));
      p.textContent = "";
      p.appendChild(label);
      return kasten;
    });
    const auswerten = el("button", "pruefen", "Auswerten");
    auswerten.type = "button";
    let gezeigt = false, ausgewertet = false;

    // Der Freitext wird nur auf dem Gerät gespeichert (localStorage), nie gesendet.
    registriere(aufgabe,
      () => {
        const haken = kaesten.map((k) => (k.type === "checkbox" ? k.checked : k.value));
        return feld.value || gezeigt ? { text: feld.value, gezeigt, haken, ausgewertet } : null;
      },
      (st) => {
        feld.value = String(st.text || "");
        aktualisiere();
        if (st.gezeigt) zeige.click();
        (st.haken || []).forEach((h, i) => {
          if (!kaesten[i]) return;
          if (kaesten[i].type === "checkbox") kaesten[i].checked = !!h;
          else kaesten[i].value = typeof h === "string" ? h : "";
        });
        if (st.gezeigt && st.ausgewertet) auswerten.click();
      });
    feld.addEventListener("input", merke);
    kaesten.forEach((k) => k.addEventListener(k.type === "checkbox" ? "change" : "input", merke));

    // Grund, warum ein Beleg nicht zählt ("" = zählt).
    function belegGrund(p, k) {
      const b = gleich(k.value);
      if (b.length < 2) return "Hier fehlt noch die Stelle aus deinem Text.";
      if (!gleich(feld.value).includes(b)) return "Das steht so nicht in deinem Text. Kopiere genau.";
      const m = p.dataset.belegMuster && new RegExp(p.dataset.belegMuster, "i");
      if (m && !m.test(k.value.trim())) return p.dataset.belegHinweis || "Diese Stelle passt noch nicht zum Punkt.";
      return "";
    }

    zeige.addEventListener("click", () => {
      if (feld.value.trim().length < 8) {
        r.className = "rueckmeldung nein";
        r.textContent = "Schreib erst eine eigene Antwort – auch wenn du unsicher bist. Genau das trainiert dein Gedächtnis.";
        return;
      }
      if (saetzeSoll && zaehleSaetze(feld.value.trim()) < saetzeSoll) {
        r.className = "rueckmeldung nein";
        r.textContent = "Noch zu kurz: Schreib mindestens " + saetzeSoll + " Sätze. Jeder Satz endet mit Punkt, Frage- oder Ausrufezeichen.";
        return;
      }
      r.textContent = "";
      feld.readOnly = true;
      zeige.remove();
      kern.hidden = false;
      kern.before(anleitung);
      kern.after(auswerten);
      gezeigt = true;
      merke();
    });

    auswerten.addEventListener("click", () => {
      ausgewertet = true;
      // Namen der Punkte vor dem Anhängen der Begründungen lesen.
      const namen = punkte.map((p) => p.textContent.trim());
      const textSenden = aufgabe.hasAttribute("data-text-senden");
      const zusatz = [];
      const erfuellt = punkte.map((p, i) => {
        const k = kaesten[i];
        if (k.type === "checkbox") return k.checked;
        const grund = belegGrund(p, k);
        if (grund) {
          p.appendChild(el("p", "beleg-grund", grund));
          // Eingetragenen Beleg mitsenden, aber nur, wenn der Text ohnehin gesendet wird.
          const wert = k.value.trim().replace(/\s+/g, " ").slice(0, 120);
          zusatz[i] = " (" + (textSenden && wert ? "eingetragen: „" + wert + "“, " : "") + grund.replace(/\.$/, "") + ")";
        }
        return !grund;
      });
      const fehlt = punkte.map((p, i) => (erfuellt[i] ? null : namen[i] + (zusatz[i] || ""))).filter(Boolean);
      const ok = punkte.length - fehlt.length >= mindestens;
      kaesten.forEach((k) => (k.disabled = true));
      auswerten.disabled = true;
      aufgabe.classList.add("geloest");
      if (!ok) aufgabe.classList.add("nicht-ganz");
      punkte.forEach((p, i) => { if (!erfuellt[i]) p.classList.add("fehlt"); });
      r.className = ok ? "rueckmeldung ok" : "rueckmeldung nein";
      r.textContent = ok
        ? "Stark! Deine Antwort hat alles Wichtige."
        : "Da fehlt noch etwas. Lies die fehlenden Punkte laut vor und schreib die Antwort einmal vollständig ab.";
      const notiz = "geschrieben: „" + feld.value.trim().replace(/\s+/g, " ").slice(0, 160) + "“";
      const nichtAbgehakt = fehlt.length ? "nicht abgehakt: " + fehlt.join(" / ") : "";
      // Der Freitext bleibt auf dem Gerät (nur beim Kopieren dabei), gesendet wird nur, was fehlte.
      // Ausnahme data-text-senden: dann holt nutzlast() den Text aus dem Feld (auch nach Neuladen).
      erfasse(aufgabe.dataset.id, ok, ok ? "" : notiz + (nichtAbgehakt ? "; " + nichtAbgehakt : ""), ok ? "" : nichtAbgehakt);
      merke();
    });
  }

  /* ---------- 8) Auf Papier rechnen, dann mit der Musterlösung vergleichen ---------- */
  function initPapier(aufgabe) {
    const muster = aufgabe.querySelector(".musterloesung");
    const kern = aufgabe.querySelector(".kernpunkte");
    const punkte = Array.from(kern.querySelectorAll("li"));
    const mindestens = Number(aufgabe.dataset.mindestens) || punkte.length;
    const r = rueckmeldung(aufgabe);
    const zeige = el("button", "pruefen", "Fertig gerechnet – Musterlösung zeigen");
    zeige.type = "button";
    aufgabe.insertBefore(zeige, muster || kern);

    const anleitung = el("p", "klein",
      "Vergleiche Schritt für Schritt mit deinem Blatt. Hake nur ab, was bei dir richtig dasteht, mit Rechenweg. Sei so streng wie dein Lehrer." +
      (mindestens < punkte.length ? " Geschafft ab " + mindestens + " von " + punkte.length + "." : ""));
    const kaesten = punkte.map((p) => {
      const label = el("label");
      const kasten = el("input");
      kasten.type = "checkbox";
      label.appendChild(kasten);
      label.appendChild(document.createTextNode(" " + p.textContent.trim()));
      p.textContent = "";
      p.appendChild(label);
      return kasten;
    });
    const auswerten = el("button", "pruefen", "Auswerten");
    auswerten.type = "button";
    let gezeigt = false, ausgewertet = false;

    registriere(aufgabe,
      () => (gezeigt ? { gezeigt, haken: kaesten.map((k) => k.checked), ausgewertet } : null),
      (st) => {
        if (st.gezeigt) zeige.click();
        (st.haken || []).forEach((h, i) => { if (kaesten[i]) kaesten[i].checked = !!h; });
        if (st.gezeigt && st.ausgewertet) auswerten.click();
      });
    kaesten.forEach((k) => k.addEventListener("change", merke));

    zeige.addEventListener("click", () => {
      zeige.remove();
      aufgabe.classList.add("gezeigt");
      kern.before(anleitung);
      kern.after(auswerten);
      gezeigt = true;
      merke();
    });

    auswerten.addEventListener("click", () => {
      ausgewertet = true;
      const fehlt = punkte.filter((p, i) => !kaesten[i].checked).map((p) => p.textContent.trim());
      const haben = punkte.length - fehlt.length;
      const ok = haben >= mindestens;
      kaesten.forEach((k) => (k.disabled = true));
      auswerten.disabled = true;
      aufgabe.classList.add("geloest");
      if (!ok) aufgabe.classList.add("nicht-ganz");
      punkte.forEach((p, i) => { if (!kaesten[i].checked) p.classList.add("fehlt"); });
      r.className = ok ? "rueckmeldung ok" : "rueckmeldung nein";
      r.textContent = haben + " von " + punkte.length + " Punkten. " + (ok
        ? (fehlt.length ? "Gut! Rechne die rot markierten Schritte trotzdem noch einmal sauber nach." : "Stark, das ist Schulaufgaben-Niveau.")
        : "Rechne die rot markierten Schritte noch einmal auf deinem Blatt, mit der Musterlösung daneben.");
      const notiz = haben + "/" + punkte.length + (fehlt.length ? "; nicht richtig: " + fehlt.join(" / ") : "");
      erfasse(aufgabe.dataset.id, ok, ok ? "" : notiz);
      merke();
    });
  }

  /* ---------- 7) Energiestufenmodell bauen ---------- */
  function initStufen(aufgabe) {
    const soll = aufgabe.dataset.loesung.split(",").map(Number);
    const gesamt = Number(aufgabe.dataset.gesamt) || soll.reduce((a, b) => a + b, 0);
    const stufen = Number(aufgabe.dataset.stufen) || 4;
    const ist = new Array(stufen).fill(0);
    const box = el("div", "stufen-modell");
    box.appendChild(el("span", "achse", "E"));
    const zeilen = [];
    for (let i = stufen - 1; i >= 0; i--) {
      const z = el("div", "stufe");
      const minus = el("button", "", "−");
      const plus = el("button", "", "+");
      minus.type = plus.type = "button";
      minus.setAttribute("aria-label", "Ein Elektron weniger auf Stufe n = " + (i + 1));
      plus.setAttribute("aria-label", "Ein Elektron mehr auf Stufe n = " + (i + 1));
      const linie = el("span", "linie");
      const zahl = el("span", "zahl", "0");
      z.append(el("span", "n", "n = " + (i + 1)), minus, linie, plus, zahl);
      minus.addEventListener("click", () => setze(i, -1));
      plus.addEventListener("click", () => setze(i, 1));
      zeilen[i] = { linie, zahl };
      box.appendChild(z);
    }
    const r = rueckmeldung(aufgabe);
    const knopf = el("button", "pruefen", "Prüfen");
    knopf.type = "button";
    aufgabe.insertBefore(box, r);
    aufgabe.insertBefore(knopf, r);
    let geprueft = false;

    registriere(aufgabe,
      () => (ist.some((z) => z) || geprueft ? { ist: ist.slice(), geprueft } : null),
      (st) => {
        (st.ist || []).forEach((z, i) => { if (i < stufen) setze(i, Number(z) || 0); });
        if (st.geprueft) knopf.click();
      });

    function setze(i, d) {
      if (aufgabe.classList.contains("geloest")) return;
      ist[i] = Math.max(0, Math.min(18, ist[i] + d));
      zeilen[i].zahl.textContent = String(ist[i]);
      zeilen[i].linie.textContent = "";
      for (let k = 0; k < ist[i]; k++) zeilen[i].linie.appendChild(el("span", "e", "−"));
      r.textContent = "";
      geprueft = false;
      merke();
    }

    knopf.addEventListener("click", () => {
      geprueft = true;
      const ohneLeer = (a) => { const b = a.slice(); while (b.length && !b[b.length - 1]) b.pop(); return b; };
      const a = ohneLeer(ist), b = ohneLeer(soll);
      const summe = ist.reduce((x, y) => x + y, 0);
      if (a.join(",") === b.join(",")) {
        aufgabe.classList.add("geloest");
        knopf.disabled = true;
        r.className = "rueckmeldung ok";
        r.textContent = "Richtig! Elektronenkonfiguration: " + b.map((z, i) => (i + 1) + hoch(z)).join(" ");
        erfasse(aufgabe.dataset.id, true);
        return;
      }
      r.className = "rueckmeldung nein";
      if (summe !== gesamt) r.textContent = "Du hast " + summe + " Elektronen gesetzt. Wie viele hat das Atom? Schau auf die Ordnungszahl.";
      else if (ist.some((z, i) => z > 2 * (i + 1) * (i + 1))) r.textContent = "Die Anzahl stimmt, aber eine Stufe ist zu voll. Höchstens 2 · n² Elektronen pro Stufe!";
      else r.textContent = "Die Anzahl stimmt, aber die Verteilung nicht. Fülle von unten nach oben und denk an die Sonderregel (Stufe 3 erst mal nur 8).";
      erfasse(aufgabe.dataset.id, false, "gesetzt: " + ohneLeer(ist).join(","));
    });
  }

  function hoch(z) {
    return String(z).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  }

  /* ---------- Fortschritt & Ergebnis kopieren ---------- */
  function bericht() {
    const ok = Array.from(ergebnisse.values()).filter((e) => e.ok).length;
    const zeilen = [
      document.title + " (" + new Date().toLocaleDateString("de-DE") + ")",
      "Beim ersten Versuch richtig: " + ok + " von " + sollZahl() +
        (uebersprungen.size ? " (übersprungen: " + Array.from(uebersprungen).join(", ") + ")" : "") +
        (ergebnisse.size < sollZahl() ? " (bearbeitet: " + ergebnisse.size + ")" : ""),
    ];
    ergebnisse.forEach((e, id) => { if (!e.ok) zeilen.push("✗ " + id + ": " + e.notiz); });
    return zeilen.join("\n");
  }

  function zeigeFortschritt() {
    const box = document.getElementById("fortschritt");
    if (!box) return;
    const ok = Array.from(ergebnisse.values()).filter((e) => e.ok).length;
    box.querySelector(".zahl").textContent = ok + " / " + sollZahl();
    let fertig = "Alles bearbeitet! Kopiere dein Ergebnis und zeig es deinen Eltern oder füge es im Chat mit Claude ein.";
    if (RUECKKANAL_URL) {
      if (sendeStatus === "ok") fertig = "Alles bearbeitet! Dein Ergebnis wurde an deine Eltern geschickt.";
      else if (sendeStatus === "fehler") fertig = "Alles bearbeitet! Senden hat nicht geklappt. Bitte kopiere dein Ergebnis und schick es deinen Eltern.";
      else fertig = "Alles bearbeitet! Dein Ergebnis wird an deine Eltern geschickt …";
    }
    box.querySelector(".stand").textContent =
      ergebnisse.size < sollZahl()
        ? "Noch " + (sollZahl() - ergebnisse.size) + " Aufgaben offen."
        : fertig;
  }

  /* ---------- Rückkanal: Ergebnis an die Eltern senden ---------- */
  let sitzung = (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
  let sendeStatus = "";     // "" | "sendet" | "ok" | "fehler"
  let schonGesendet = false; // nach dem ersten Senden geht jede Änderung erneut raus (Upsert)
  let sendetGerade = false, nochmal = false, senderTimer = 0;
  let sendeMeldung = null;

  function rueckkanalGeaendert() {
    if (!RUECKKANAL_URL) return;
    if (schonGesendet || ergebnisse.size >= sollZahl()) {
      clearTimeout(senderTimer);
      senderTimer = setTimeout(senden, 1200); // kurz warten, falls gleich noch etwas kommt
      setzeSendeStatus("sendet", "Wird gesendet …");
    }
  }

  function nutzlast() {
    const fehler = [], aufgaben = {};
    let richtig = 0;
    ergebnisse.forEach((e, id) => {
      aufgaben[id] = e.ok;
      if (e.ok) richtig++;
      else fehler.push({ id, notiz: e.senden.slice(0, 500) });
    });
    const texte = [];
    document.querySelectorAll(".aufgabe.selbst[data-text-senden]").forEach((a) => {
      const feld = a.querySelector("textarea");
      const text = feld ? feld.value.trim() : "";
      if (text && ergebnisse.has(a.dataset.id)) texte.push({ id: a.dataset.id, text: text.slice(0, 8000) });
    });
    return {
      version: 1,
      sitzung,
      datum: new Date().toISOString(),
      pfad: location.pathname,
      titel: document.title.slice(0, 300),
      richtig,
      gesamt: sollZahl(), // ohne übersprungene; die fehlen dann einfach in "aufgaben"
      bearbeitet: ergebnisse.size,
      fehler,
      aufgaben,
      texte,
    };
  }

  function setzeSendeStatus(s, text) {
    sendeStatus = s;
    if (sendeMeldung) sendeMeldung.textContent = text;
    zeigeFortschritt();
  }

  async function senden() {
    clearTimeout(senderTimer);
    if (!RUECKKANAL_URL) return;
    if (sendetGerade) { nochmal = true; return; }
    sendetGerade = true;
    schonGesendet = true;
    merke();
    setzeSendeStatus("sendet", "Wird gesendet …");
    const paket = nutzlast();
    const abbruch = new AbortController();
    const uhr = setTimeout(() => abbruch.abort(), 20000);
    try {
      const antwort = await fetch(RUECKKANAL_URL, {
        method: "POST",
        body: JSON.stringify(paket),
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        signal: abbruch.signal,
      });
      const daten = await antwort.json();
      if (!daten || !daten.ok) throw new Error("abgelehnt");
      if (paket.bearbeitet >= paket.gesamt) { fertigGesendet = true; merke(); }
      setzeSendeStatus("ok", "Gesendet ✓");
    } catch (_) {
      setzeSendeStatus("fehler", "Senden hat nicht geklappt, bitte Ergebnis kopieren.");
    } finally {
      clearTimeout(uhr);
      sendetGerade = false;
      if (nochmal) { nochmal = false; senden(); }
    }
  }

  function initFortschritt() {
    const box = document.getElementById("fortschritt");
    if (!box) return;
    box.innerHTML = "";
    box.appendChild(el("div", "", "Beim ersten Versuch richtig"));
    box.appendChild(el("div", "zahl", "0 / " + aufgabenZahl));
    box.appendChild(el("div", "stand klein", ""));
    const knopf = el("button", "pruefen", "Ergebnis kopieren");
    knopf.type = "button";
    const meldung = el("span", "klein", "");
    meldung.style.marginLeft = ".6rem";
    knopf.addEventListener("click", async () => {
      const text = bericht();
      try {
        await navigator.clipboard.writeText(text);
        meldung.textContent = "Kopiert ✓";
      } catch (_) {
        const ta = el("textarea");
        ta.value = text; ta.rows = 6; ta.style.width = "100%";
        box.appendChild(ta); ta.select();
        meldung.textContent = "Bitte den Text unten markieren und kopieren.";
      }
    });
    if (RUECKKANAL_URL) {
      const senden_ = el("button", "pruefen", "Ergebnis senden");
      senden_.type = "button";
      senden_.addEventListener("click", senden);
      box.appendChild(senden_);
      sendeMeldung = el("span", "klein", "");
      sendeMeldung.setAttribute("aria-live", "polite");
      sendeMeldung.style.marginLeft = ".6rem";
      box.appendChild(sendeMeldung);
      box.appendChild(el("br"));
    }
    box.appendChild(knopf);
    box.appendChild(meldung);
    box.appendChild(el("br"));
    box.appendChild(vonVornKnopf());
    zeigeFortschritt();
  }

  /* ---------- Abkürzung: wer die ersten Aufgaben kann, darf den Rest überspringen ---------- */
  const abkuerzungen = [];

  function initAbkuerzung(box, i) {
    const wenn = (box.dataset.wenn || "").split(",").map((x) => x.trim()).filter(Boolean);
    const spring = (box.dataset.ueberspringt || "").split(",").map((x) => x.trim()).filter(Boolean);
    if (!wenn.length || !spring.length) return;
    box.dataset.id = box.dataset.id || "_abk" + (i + 1);
    box.dataset.fp = fingerabdruck(box.dataset.wenn + "|" + box.dataset.ueberspringt);
    const ziel = box.dataset.ziel ? document.getElementById(box.dataset.ziel) : null;
    const text = box.innerHTML.trim();
    box.innerHTML = "";
    box.hidden = true;
    const p = el("p");
    p.innerHTML = text || (wenn.join(" und ") + " beim ersten Versuch richtig. Du darfst " + spring.join(", ") + " überspringen.");
    const los = el("button", "pruefen", "Überspringen" + (ziel ? " und weiter" : ""));
    los.type = "button";
    const zurueck = el("button", "pruefen", "Doch alle rechnen");
    zurueck.type = "button";
    const info = el("p", "klein", "");
    box.append(p, los, zurueck, info);
    const a = { box, wenn, spring, gesprungen: false, los, zurueck, info, p };
    abkuerzungen.push(a);
    los.addEventListener("click", () => {
      a.gesprungen = true;
      pruefeAbkuerzungen();
      rueckkanalGeaendert();
      zeigeFortschritt();
      merke();
      if (ziel) ziel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    zurueck.addEventListener("click", () => {
      a.gesprungen = false;
      pruefeAbkuerzungen();
      zeigeFortschritt();
      merke();
    });
    registriere(box, () => (a.gesprungen ? { gesprungen: true } : null), (st) => { a.gesprungen = !!st.gesprungen; });
  }

  function pruefeAbkuerzungen() {
    uebersprungen.clear();
    abkuerzungen.forEach((a) => {
      const erlaubt = a.wenn.every((id) => ergebnisse.has(id) && ergebnisse.get(id).ok);
      const offen = a.spring.filter((id) => !ergebnisse.has(id));
      if (!erlaubt) a.gesprungen = false;
      if (a.gesprungen) offen.forEach((id) => uebersprungen.add(id));
      a.box.hidden = !erlaubt || (!a.gesprungen && !offen.length);
      a.p.hidden = a.gesprungen;
      a.los.hidden = a.gesprungen;
      a.zurueck.hidden = !a.gesprungen;
      a.info.textContent = a.gesprungen ? "Übersprungen: " + offen.join(", ") + ". Du kannst sie trotzdem noch rechnen." : "";
    });
    zeigeUebersprungen();
  }

  function zeigeUebersprungen() {
    document.querySelectorAll(".aufgabe").forEach((x) => x.classList.toggle("uebersprungen", uebersprungen.has(x.dataset.id)));
  }

  function start() {
    const aufgaben = document.querySelectorAll(".aufgabe");
    aufgaben.forEach((a, i) => {
      if (!a.dataset.id) a.dataset.id = String(i + 1);
      a.dataset.fp = fingerabdruck(a.className + "\n" + a.innerHTML); // vor dem Umbau durch init*
      nummeriere(a);
      if (a.classList.contains("mc")) initMC(a);
      else if (a.classList.contains("markieren")) initMarkieren(a);
      else if (a.classList.contains("komma")) initKomma(a);
      else if (a.classList.contains("satzzeichen")) initSatzzeichen(a);
      else if (a.classList.contains("eingabe")) initEingabe(a);
      else if (a.classList.contains("zuordnen")) initZuordnen(a);
      else if (a.classList.contains("selbst")) initSelbst(a);
      else if (a.classList.contains("stufen")) initStufen(a);
      else if (a.classList.contains("papier")) initPapier(a);
    });
    aufgabenZahl = aufgaben.length;
    document.querySelectorAll(".abkuerzung").forEach(initAbkuerzung);
    initFortschritt();
    wiederherstellen();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
