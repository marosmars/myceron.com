"""Builds the Inside the Lines landing pages: public/insidethelines/index.html (en) and sk/, cs/, de/.

  python3 scripts/insidethelines_i18n.py

Edit the texts here, not the generated HTML. Privacy (drawn on the phone, nothing uploaded) is the lead message.
The legal pages (terms, privacy) stay English only.
"""
import html
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public/insidethelines"
PLAY = "https://play.google.com/store/apps/details?id=com.myceron.insidethelines"
LANGS = ["en", "sk", "cs", "de"]

S = {
    "en": dict(
        title="Inside the Lines – Photos into coloring pages, privately on your phone",
        desc="Inside the Lines turns your photos into printable coloring pages, right on your Android phone. Your photos are never uploaded: no cloud, no account, no ads.",
        og_desc="Turn any photo into a printable coloring page. Drawn on your phone, nothing is uploaded.",
        h1="Your photos,<br><span>ready to color.</span>",
        lead="Inside the Lines turns any photo into a clean, printable coloring page: the family, the dog, a birthday cake, a favorite teddy. Pick a photo, print, color.",
        privacy="Drawn on your phone. Your photos are never uploaded.",
        privacy_sub="No cloud, no account, no ads, no tracking.",
        badge_alt="Get it on Google Play", badge="en",
        small="For Android 9 and newer. 2 new photos a day free, one-time unlock for unlimited pages.",
        cmp_label="Drag to compare photo and coloring page",
        alt_teddy_photo="Photo of a teddy bear", alt_teddy_page="The same teddy bear as a coloring page",
        h2_examples="From photo to page in seconds",
        ex=[("kid", "Kids and their pets", "child with a kitten"), ("puppy", "The family dog", "puppy in the snow"),
            ("cake", "Birthday memories", "birthday cake"), ("ducks", "Days out", "child with ducks")],
        alt_photo="Photo: {}", alt_page="Coloring page: {}",
        ex_note="Example photos are illustrations; the pages are drawn by the app.",
        h2_private="Your photos stay yours",
        private_p="Most AI apps send your pictures to a server. Inside the Lines does not: the drawing model is built into the app and runs on your phone. Your children's photos never leave the device, there is no account to create, and the app works in flight mode.",
        h2_features="Made for parents",
        features=[("🔒", "Private by design", "The drawing runs on your phone. Your photos never leave it: no account, no cloud, no tracking."),
                  ("🖨️", "Made for printing", "Clean black outlines on white, a full A4 page. Print directly or share as PDF."),
                  ("✂️", "Just the subject", "Keep or remove the background and zoom in on the subject with one tap."),
                  ("📴", "Works offline", "No internet needed to draw, at home, in the car or on holiday."),
                  ("🌍", "37 languages", "From English and Slovak to Japanese and Hindi."),
                  ("🎁", "Great for gifts", "Personal coloring books for birthdays, grandparents, classrooms and rainy afternoons.")],
        h2_price="Simple and fair",
        free_h="Free", free_p="2 new photos every day, and the built-in sample as often as you like. No ads.",
        full_h="Full version · <b>€4.99</b>", full_p="One-time purchase through Google Play: unlimited pages, forever. No subscription.",
        h2_faq="Questions",
        faq=[("Are my photos uploaded anywhere?", "No. The app draws the page with a model that runs on your phone. Photos and pages stay on your device unless you share or print them yourself."),
             ("Which phones does it work on?", "Android 9 or newer with a 64-bit processor, which covers almost every phone from the last six years. Drawing a page takes a few seconds."),
             ("Is it for kids?", "The app is used by parents, teachers and other adults to make pages for children. Purchases are protected by a grown-up check."),
             ("Can I get a refund?", "Within 48 hours of the purchase you can request a refund in Google Play. After that, purchases are final, unless the app does not work properly on your phone and we cannot fix it: then write to <a href=\"mailto:myceron@myceron.com\">myceron@myceron.com</a>. See the <a href=\"/insidethelines/terms/\">terms of use</a>.")],
        privacy_link="Privacy policy", terms_link="Terms of use",
        tm="Google Play and the Google Play logo are trademarks of Google LLC.", legal_note=""),
    "sk": dict(
        title="Inside the Lines – Omaľovánky z vašich fotiek, priamo v mobile",
        desc="Inside the Lines premení vaše fotky na omaľovánky na vytlačenie, priamo v mobile s Androidom. Fotky sa nikam nenahrávajú: žiadny cloud, žiadny účet, žiadne reklamy.",
        og_desc="Z akejkoľvek fotky omaľovánka na vytlačenie. Kreslí sa v mobile, nič sa nenahráva.",
        h1="Vaše fotky,<br><span>pripravené na farbenie.</span>",
        lead="Inside the Lines premení akúkoľvek fotku na čistú omaľovánku na vytlačenie: rodinu, psa, narodeninovú tortu či obľúbeného macka. Vyberte fotku, vytlačte, vyfarbite.",
        privacy="Kreslí sa vo vašom mobile. Fotky sa nikdy nenahrávajú.",
        privacy_sub="Žiadny cloud, žiadny účet, žiadne reklamy, žiadne sledovanie.",
        badge_alt="Teraz na Google Play", badge="sk",
        small="Pre Android 9 a novší. 2 nové fotky denne zadarmo, jednorazové odomknutie pre neobmedzený počet omaľovánok.",
        cmp_label="Potiahnite a porovnajte fotku s omaľovánkou",
        alt_teddy_photo="Fotka plyšového medvedíka", alt_teddy_page="Ten istý medvedík ako omaľovánka",
        h2_examples="Z fotky omaľovánka za pár sekúnd",
        ex=[("kid", "Deti a ich zvieratká", "dieťa s mačiatkom"), ("puppy", "Rodinný pes", "šteňa v snehu"),
            ("cake", "Narodeninové spomienky", "narodeninová torta"), ("ducks", "Výlety", "dieťa s kačkami")],
        alt_photo="Fotka: {}", alt_page="Omaľovánka: {}",
        ex_note="Ukážkové fotky sú ilustračné, omaľovánky nakreslila aplikácia.",
        h2_private="Vaše fotky zostanú u vás",
        private_p="Väčšina AI aplikácií posiela vaše obrázky na server. Inside the Lines nie: kresliaci model je súčasťou aplikácie a beží vo vašom mobile. Fotky vašich detí nikdy neopustia zariadenie, nemusíte si zakladať účet a aplikácia funguje aj v režime lietadlo.",
        h2_features="Pre rodičov",
        features=[("🔒", "Súkromie od základu", "Kreslí sa vo vašom mobile. Fotky ho nikdy neopustia: žiadny účet, žiadny cloud, žiadne sledovanie."),
                  ("🖨️", "Na tlač", "Čisté čierne obrysy na bielom, celá strana A4. Vytlačte priamo alebo pošlite ako PDF."),
                  ("✂️", "Len to podstatné", "Ponechajte alebo odstráňte pozadie a jedným ťuknutím priblížte hlavný motív."),
                  ("📴", "Funguje offline", "Na kreslenie netreba internet, doma, v aute aj na dovolenke."),
                  ("🌍", "37 jazykov", "Od slovenčiny a angličtiny po japončinu a hindčinu."),
                  ("🎁", "Skvelý darček", "Vlastné omaľovánky na narodeniny, pre starých rodičov, do škôlky aj na daždivé popoludnia.")],
        h2_price="Jednoducho a férovo",
        free_h="Zadarmo", free_p="2 nové fotky každý deň a vstavanú ukážku koľkokrát chcete. Bez reklám.",
        full_h="Plná verzia · <b>4,99 €</b>", full_p="Jednorazový nákup cez Google Play: neobmedzený počet omaľovánok navždy. Žiadne predplatné.",
        h2_faq="Otázky",
        faq=[("Nahrávajú sa moje fotky niekam?", "Nie. Aplikácia kreslí omaľovánku modelom, ktorý beží vo vašom mobile. Fotky aj omaľovánky zostávajú v zariadení, kým ich sami nezdieľate alebo nevytlačíte."),
             ("Na akých mobiloch funguje?", "Android 9 alebo novší so 64-bitovým procesorom, teda takmer každý mobil z posledných šiestich rokov. Nakreslenie omaľovánky trvá pár sekúnd."),
             ("Je to aplikácia pre deti?", "Aplikáciu používajú rodičia, učitelia a iní dospelí, aby pripravili omaľovánky pre deti. Nákupy chráni kontrola pre dospelých."),
             ("Môžem dostať peniaze späť?", "Do 48 hodín od nákupu môžete požiadať o vrátenie peňazí v Google Play. Potom je nákup konečný, okrem prípadu, keď aplikácia vo vašom mobile nefunguje správne a nevieme to opraviť: vtedy napíšte na <a href=\"mailto:myceron@myceron.com\">myceron@myceron.com</a>. Pozrite si <a href=\"/insidethelines/terms/\">podmienky používania</a> (v angličtine).")],
        privacy_link="Ochrana súkromia", terms_link="Podmienky používania",
        tm="Google Play a logo Google Play sú ochranné známky spoločnosti Google LLC.", legal_note=" (v angličtine)"),
    "cs": dict(
        title="Inside the Lines – Omalovánky z vašich fotek, přímo v mobilu",
        desc="Inside the Lines promění vaše fotky v omalovánky k vytištění, přímo v mobilu s Androidem. Fotky se nikam nenahrávají: žádný cloud, žádný účet, žádné reklamy.",
        og_desc="Z jakékoli fotky omalovánka k vytištění. Kreslí se v mobilu, nic se nenahrává.",
        h1="Vaše fotky,<br><span>připravené k vybarvení.</span>",
        lead="Inside the Lines promění jakoukoli fotku v čistou omalovánku k vytištění: rodinu, psa, narozeninový dort nebo oblíbeného medvídka. Vyberte fotku, vytiskněte, vybarvěte.",
        privacy="Kreslí se ve vašem mobilu. Fotky se nikdy nenahrávají.",
        privacy_sub="Žádný cloud, žádný účet, žádné reklamy, žádné sledování.",
        badge_alt="Nyní na Google Play", badge="cs",
        small="Pro Android 9 a novější. 2 nové fotky denně zdarma, jednorázové odemčení pro neomezený počet omalovánek.",
        cmp_label="Přetáhněte a porovnejte fotku s omalovánkou",
        alt_teddy_photo="Fotka plyšového medvídka", alt_teddy_page="Tentýž medvídek jako omalovánka",
        h2_examples="Z fotky omalovánka za pár sekund",
        ex=[("kid", "Děti a jejich zvířátka", "dítě s koťátkem"), ("puppy", "Rodinný pes", "štěně ve sněhu"),
            ("cake", "Narozeninové vzpomínky", "narozeninový dort"), ("ducks", "Výlety", "dítě s kachnami")],
        alt_photo="Fotka: {}", alt_page="Omalovánka: {}",
        ex_note="Ukázkové fotky jsou ilustrační, omalovánky nakreslila aplikace.",
        h2_private="Vaše fotky zůstanou u vás",
        private_p="Většina AI aplikací posílá vaše obrázky na server. Inside the Lines ne: kreslicí model je součástí aplikace a běží ve vašem mobilu. Fotky vašich dětí nikdy neopustí zařízení, nemusíte si zakládat účet a aplikace funguje i v režimu letadlo.",
        h2_features="Pro rodiče",
        features=[("🔒", "Soukromí od základu", "Kreslí se ve vašem mobilu. Fotky ho nikdy neopustí: žádný účet, žádný cloud, žádné sledování."),
                  ("🖨️", "Pro tisk", "Čisté černé obrysy na bílém, celá strana A4. Vytiskněte přímo nebo pošlete jako PDF."),
                  ("✂️", "Jen to podstatné", "Ponechte nebo odstraňte pozadí a jedním klepnutím přibližte hlavní motiv."),
                  ("📴", "Funguje offline", "Ke kreslení není potřeba internet, doma, v autě i na dovolené."),
                  ("🌍", "37 jazyků", "Od češtiny a angličtiny po japonštinu a hindštinu."),
                  ("🎁", "Skvělý dárek", "Vlastní omalovánky k narozeninám, pro prarodiče, do školky i na deštivá odpoledne.")],
        h2_price="Jednoduše a férově",
        free_h="Zdarma", free_p="2 nové fotky každý den a vestavěnou ukázku kolikrát chcete. Bez reklam.",
        full_h="Plná verze", full_p="Jednorázový nákup přes Google Play: neomezený počet omalovánek navždy. Žádné předplatné.",
        h2_faq="Otázky",
        faq=[("Nahrávají se moje fotky někam?", "Ne. Aplikace kreslí omalovánku modelem, který běží ve vašem mobilu. Fotky i omalovánky zůstávají v zařízení, dokud je sami nesdílíte nebo nevytisknete."),
             ("Na jakých mobilech funguje?", "Android 9 nebo novější s 64bitovým procesorem, tedy téměř každý mobil z posledních šesti let. Nakreslení omalovánky trvá pár sekund."),
             ("Je to aplikace pro děti?", "Aplikaci používají rodiče, učitelé a další dospělí, aby připravili omalovánky pro děti. Nákupy chrání kontrola pro dospělé."),
             ("Mohu dostat peníze zpět?", "Do 48 hodin od nákupu můžete požádat o vrácení peněz v Google Play. Poté je nákup konečný, kromě případu, kdy aplikace ve vašem mobilu nefunguje správně a neumíme to opravit: pak napište na <a href=\"mailto:myceron@myceron.com\">myceron@myceron.com</a>. Viz <a href=\"/insidethelines/terms/\">podmínky použití</a> (v angličtině).")],
        privacy_link="Ochrana soukromí", terms_link="Podmínky použití",
        tm="Google Play a logo Google Play jsou ochranné známky společnosti Google LLC.", legal_note=" (v angličtině)"),
    "de": dict(
        title="Inside the Lines – Ausmalbilder aus Ihren Fotos, privat auf dem Handy",
        desc="Inside the Lines macht aus Ihren Fotos Ausmalbilder zum Ausdrucken, direkt auf Ihrem Android-Handy. Ihre Fotos werden nie hochgeladen: keine Cloud, kein Konto, keine Werbung.",
        og_desc="Aus jedem Foto ein Ausmalbild zum Ausdrucken. Gezeichnet auf dem Handy, nichts wird hochgeladen.",
        h1="Ihre Fotos,<br><span>bereit zum Ausmalen.</span>",
        lead="Inside the Lines macht aus jedem Foto ein sauberes Ausmalbild zum Ausdrucken: die Familie, den Hund, die Geburtstagstorte, den Lieblingsteddy. Foto wählen, drucken, ausmalen.",
        privacy="Gezeichnet auf Ihrem Handy. Ihre Fotos werden nie hochgeladen.",
        privacy_sub="Keine Cloud, kein Konto, keine Werbung, kein Tracking.",
        badge_alt="Jetzt bei Google Play", badge="de",
        small="Für Android 9 und neuer. 2 neue Fotos pro Tag kostenlos, einmalige Freischaltung für unbegrenzt viele Ausmalbilder.",
        cmp_label="Ziehen, um Foto und Ausmalbild zu vergleichen",
        alt_teddy_photo="Foto eines Teddybären", alt_teddy_page="Derselbe Teddybär als Ausmalbild",
        h2_examples="Vom Foto zum Ausmalbild in Sekunden",
        ex=[("kid", "Kinder und ihre Tiere", "Kind mit Kätzchen"), ("puppy", "Der Familienhund", "Welpe im Schnee"),
            ("cake", "Geburtstagserinnerungen", "Geburtstagstorte"), ("ducks", "Ausflüge", "Kind mit Enten")],
        alt_photo="Foto: {}", alt_page="Ausmalbild: {}",
        ex_note="Die Beispielfotos sind Illustrationen; die Ausmalbilder hat die App gezeichnet.",
        h2_private="Ihre Fotos bleiben Ihre",
        private_p="Die meisten KI-Apps schicken Ihre Bilder an einen Server. Inside the Lines nicht: Das Zeichenmodell ist in die App eingebaut und läuft auf Ihrem Handy. Die Fotos Ihrer Kinder verlassen nie das Gerät, Sie brauchen kein Konto, und die App funktioniert sogar im Flugmodus.",
        h2_features="Für Eltern gemacht",
        features=[("🔒", "Privat von Grund auf", "Gezeichnet wird auf Ihrem Handy. Ihre Fotos verlassen es nie: kein Konto, keine Cloud, kein Tracking."),
                  ("🖨️", "Zum Ausdrucken", "Klare schwarze Linien auf Weiß, eine ganze A4-Seite. Direkt drucken oder als PDF teilen."),
                  ("✂️", "Nur das Motiv", "Hintergrund behalten oder entfernen und mit einem Tipp auf das Motiv zoomen."),
                  ("📴", "Funktioniert offline", "Kein Internet nötig, zu Hause, im Auto oder im Urlaub."),
                  ("🌍", "37 Sprachen", "Von Deutsch und Englisch bis Japanisch und Hindi."),
                  ("🎁", "Tolles Geschenk", "Persönliche Malbücher zum Geburtstag, für Großeltern, für die Kita und für Regentage.")],
        h2_price="Einfach und fair",
        free_h="Kostenlos", free_p="2 neue Fotos pro Tag und das eingebaute Beispiel so oft Sie wollen. Keine Werbung.",
        full_h="Vollversion · <b>4,99 €</b>", full_p="Einmaliger Kauf über Google Play: unbegrenzt viele Ausmalbilder, für immer. Kein Abo.",
        h2_faq="Fragen",
        faq=[("Werden meine Fotos irgendwohin hochgeladen?", "Nein. Die App zeichnet das Ausmalbild mit einem Modell, das auf Ihrem Handy läuft. Fotos und Ausmalbilder bleiben auf Ihrem Gerät, solange Sie sie nicht selbst teilen oder drucken."),
             ("Auf welchen Handys läuft die App?", "Android 9 oder neuer mit 64-Bit-Prozessor, also fast jedes Handy der letzten sechs Jahre. Ein Ausmalbild dauert wenige Sekunden."),
             ("Ist die App für Kinder?", "Eltern, Lehrkräfte und andere Erwachsene nutzen die App, um Ausmalbilder für Kinder zu machen. Käufe sind durch eine Erwachsenen-Abfrage geschützt."),
             ("Bekomme ich mein Geld zurück?", "Innerhalb von 48 Stunden nach dem Kauf können Sie bei Google Play eine Erstattung beantragen. Danach ist der Kauf endgültig, außer die App funktioniert auf Ihrem Handy nicht richtig und wir können es nicht beheben: Dann schreiben Sie an <a href=\"mailto:myceron@myceron.com\">myceron@myceron.com</a>. Siehe <a href=\"/insidethelines/terms/\">Nutzungsbedingungen</a> (auf Englisch).")],
        privacy_link="Datenschutz", terms_link="Nutzungsbedingungen",
        tm="Google Play und das Google-Play-Logo sind Marken von Google LLC.", legal_note=" (auf Englisch)"),
}

CSS = open(pathlib.Path(__file__).with_name("insidethelines.css")).read()


def url(lang):
    return "https://myceron.com/insidethelines/" + ("" if lang == "en" else lang + "/")


def page(lang):
    t = S[lang]
    e = html.escape
    alts = "\n".join(f'<link rel="alternate" hreflang="{l}" href="{url(l)}">' for l in LANGS) + \
        f'\n<link rel="alternate" hreflang="x-default" href="{url("en")}">'
    switch = " · ".join(f'<b>{l.upper()}</b>' if l == lang else f'<a href="{url(l).replace("https://myceron.com", "")}">{l.upper()}</a>' for l in LANGS)
    play = PLAY + ("" if lang == "en" else f"&amp;hl={lang}")
    ex = "\n".join(
        f'    <div class="card"><div class="pair"><img src="/insidethelines/img/{k}-photo.webp" alt="{e(t["alt_photo"].format(a))}" loading="lazy">'
        f'<img src="/insidethelines/img/{k}-page.webp" alt="{e(t["alt_page"].format(a))}" loading="lazy"></div><p>{e(cap)}</p></div>'
        for k, cap, a in t["ex"])
    feats = "\n".join(f'    <div class="f"><div class="ic">{i}</div><h3>{e(h)}</h3><p>{e(p)}</p></div>' for i, h, p in t["features"])
    faq = "\n".join(f'  <details><summary>{e(q)}</summary><p>{a}</p></details>' for q, a in t["faq"])
    ld = ('{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Inside the Lines","operatingSystem":"Android 9+",'
          '"applicationCategory":"DesignApplication","inLanguage":"' + lang + '","description":"' + t["og_desc"].replace('"', "'") + '",'
          '"url":"' + PLAY + '","offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"},'
          '"publisher":{"@type":"Organization","name":"Myceron s. r. o.","url":"https://myceron.com"}}')
    return f"""<!doctype html>
<!-- generated by scripts/insidethelines_i18n.py: edit the texts there -->
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="p:domain_verify" content="0111fb7944123ee9914a08806d7f9579">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t["title"])}</title>
<meta name="description" content="{e(t["desc"])}">
<meta property="og:title" content="{e(t["title"])}">
<meta property="og:description" content="{e(t["og_desc"])}">
<meta property="og:image" content="https://myceron.com/insidethelines/img/teddy-page.webp">
<meta property="og:type" content="website">
<meta property="og:url" content="{url(lang)}">
<link rel="canonical" href="{url(lang)}">
{alts}
<script type="application/ld+json">
{ld}
</script>
<link rel="icon" href="/insidethelines/img/icon.png">
<style>
{CSS}</style>
</head>
<body>
<div class="wrap">
<header><img src="/insidethelines/img/icon.png" alt=""><b>Inside the Lines</b><nav class="langs">{switch}</nav></header>

<div class="hero">
  <div>
    <h1>{t["h1"]}</h1>
    <div class="privacy"><span class="lock">🔒</span><div><b>{e(t["privacy"])}</b><br><span>{e(t["privacy_sub"])}</span></div></div>
    <p class="lead">{e(t["lead"])}</p>
    <div><a class="badge" href="{play}"><img alt="{e(t["badge_alt"])}" src="https://play.google.com/intl/en_us/badges/static/images/badges/{t["badge"]}_badge_web_generic.png"></a></div>
    <p class="small">{e(t["small"])}</p>
  </div>
  <div class="compare" id="cmp" aria-label="{e(t["cmp_label"])}">
    <img src="/insidethelines/img/teddy-photo.webp" alt="{e(t["alt_teddy_photo"])}">
    <img class="top" src="/insidethelines/img/teddy-page.webp" alt="{e(t["alt_teddy_page"])}">
    <div class="bar"></div><div class="knob">⇆</div>
  </div>
</div>

<section class="private">
  <h2>🔒 {e(t["h2_private"])}</h2>
  <p>{e(t["private_p"])}</p>
</section>

<section>
  <h2>{e(t["h2_examples"])}</h2>
  <div class="grid">
{ex}
  </div>
  <p class="small">{e(t["ex_note"])}</p>
</section>

<section>
  <h2>{e(t["h2_features"])}</h2>
  <div class="features">
{feats}
  </div>
</section>

<section>
  <h2>{e(t["h2_price"])}</h2>
  <div class="price">
    <div class="f"><h3>{e(t["free_h"])}</h3><p>{e(t["free_p"])}</p></div>
    <div class="f"><h3>{t["full_h"]}</h3><p>{e(t["full_p"])}</p></div>
  </div>
</section>

<section>
  <h2>{e(t["h2_faq"])}</h2>
{faq}
</section>

<footer>
  © Myceron s. r. o., Bratislava, Slovakia · <a href="mailto:myceron@myceron.com">myceron@myceron.com</a> ·
  <a href="/insidethelines/privacy/">{e(t["privacy_link"])}</a>{e(t["legal_note"])} · <a href="/insidethelines/terms/">{e(t["terms_link"])}</a>{e(t["legal_note"])}<br>
  {e(t["tm"])}
</footer>
</div>
<script>
(function () {{
  var c = document.getElementById("cmp"), top = c.querySelector(".top"), bar = c.querySelector(".bar"), knob = c.querySelector(".knob"), drag = false;
  function set(x) {{
    var r = c.getBoundingClientRect(), p = Math.min(100, Math.max(0, (x - r.left) / r.width * 100));
    top.style.clipPath = "inset(0 0 0 " + p + "%)"; bar.style.left = p + "%"; knob.style.left = p + "%";
  }}
  c.addEventListener("pointerdown", function (e) {{ drag = true; c.setPointerCapture(e.pointerId); set(e.clientX); }});
  c.addEventListener("pointermove", function (e) {{ if (drag) set(e.clientX); }});
  c.addEventListener("pointerup", function () {{ drag = false; }});
}})();
</script>
</body>
</html>
"""


if __name__ == "__main__":
    for lang in LANGS:
        out = ROOT / ("index.html" if lang == "en" else f"{lang}/index.html")
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page(lang))
        print(out)
