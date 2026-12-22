# amasyalimentalhistory.js — ekranFilm() (satır 1557)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranFilm-2.md)

```javascript
function ekranFilm(B)
{
    var c = B.c, p = B.p, st = PS(p);
    var ad = metin(st.getString("mh_hedef"));
    var tamam = Number(st.getNumber("mh_tamam")) === 1;

    if (ad === "" || !tamam) { sinyalYok(B, ad, Number(st.getNumber("mh_tarama"))); return; }

    var h = oyuncuBul(c, ad);
    var film = filmKareleri(c, ad, h, opCap(p));
    var filtre = metin(st.getString("mh_filtre")) || "hepsi";
    var ara = metin(st.getString("mh_ara"));
    var kareler = filtreliKareler(film.kareler, filtre, ara);
    var n = kareler.length;
    var idx = Math.max(0, Math.min(n - 1, Number(st.getNumber("mh_idx")) || 0));

    st.setNumber("mh_idx", idx);

    // ekran çerçevesi
    B.g.rect(CX, 36, CW, 150, argb(0x05030b, 255));
    B.g.rect(CX, 36, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 185, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 36, 1, 150, argb(C_MOR, 255));
    B.g.rect(CX + CW - 1, 36, 1, 150, argb(C_MOR, 255));

    // portre
    B.g.rect(CX + 6, 42, 88, 138, argb(0x120d26, 255));

    var m = h !== null ? denekMorph(h) : null;

    if (m !== null)
    {
        try
        {
            var mc = B.ui.morph(m);

            yer(mc, CX + 8, 44, 84, 104);
            mc.position(0, 1.0, 0).rotation(-6, 22).distance(2.1).fov(40).enabled(false);
        }
        catch (e1) {}
    }

    etiket(B, "§d" + kisalt(ad, 14), CX + 10, 151, 82, C_YAZI);
    etiket(B, "§8Sev " + film.seviye + " • " + (film.gizlenen > 0 ? film.gizlenen + " şifreli" : "tümü açık"), CX + 10, 162, 84, C_YAZI);
    etiket(B, filtre === "ara" && ara !== "" ? "§eAra: " + kisalt(ara, 10) : "§8" + metin(st.getString("mh_derin_ad")), CX + 10, 172, 84, C_YAZI);
```
