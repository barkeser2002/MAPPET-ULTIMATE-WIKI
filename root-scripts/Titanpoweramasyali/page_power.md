# Titanpoweramasyali.js — page_power() (satır 664)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- sayfalar
function page_power(X, col)
{
    var st = X.st;
    var on = isOn(st);
    var last = jget(st, NS + "lastrun", null);
    var log = jget(st, NS + "log", []);
    var seen = false;

    for (var i = 0; i < log.length; i++)
    {
        if (log[i].k !== "toggle") seen = true;
    }

    head(col, "Titan Power");

    card(col, [
        ["DURUM:  " + (on ? "A\u00c7IK" : "KAPALI"), on ? 0x69f0ae : 0xff8a80],
        [on ? "Yumruk att\u0131\u011f\u0131nda komut \u00e7al\u0131\u015f\u0131r." : "Yumruk normal. Hi\u00e7bir \u015fey olmaz.", 0xb0a098]
    ], on ? C(0x66, 0x6a2308) : C(0x55, 0x2a2320));

    var r = col.row(3);

    r.getCurrent().h(30);
    r.button(on ? "TITAN POWER'I KAPAT" : "TITAN POWER'I A\u00c7").id("tt.toggle").h(30).background(on ? 0x9b2a1c : 0xd9650b);

    stats(col, [
        ["Tetiklenme", Math.floor(st.getNumber(NS + "cnt")), 0xffb347],
        ["Son tetik", last ? ago(last.t) : "-", 0x81d4fa],
        ["Son sonu\u00e7", last ? (last.r >= 1 ? "BA\u015eARILI" : "HATA") : "-", last ? (last.r >= 1 ? 0x69f0ae : 0xff8a80) : 0x90a4ae],
        ["Sald\u0131ran rol\u00fc", X.cf.rol, 0xce93d8]
    ]);

    line(col, "Komut: /" + clip(X.cf.komut, 56), 0xb0a098, 11);

    var t = col.row(3);

    t.getCurrent().h(18);
    btn(t, "Komutu \u015eimdi Dene", "tt.test", BTN.gold);
    btn(t, "Olaylar\u0131 G\u00f6r", "nav.log", BTN.neu);

    if (!seen)
    {
        textBlock(col, "Hen\u00fcz hi\u00e7 yumruk olay\u0131 gelmedi. 'yumruk' fonksiyonunu Mappet'in sald\u0131r\u0131/hasar olay\u0131na ba\u011flad\u0131\u011f\u0131ndan emin ol (Rehber sekmesine bak).", 0xffcc80, C(0x66, 0x4a2a10));
    }
}
```
