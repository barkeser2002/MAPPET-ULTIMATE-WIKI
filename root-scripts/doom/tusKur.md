# doom.js — tusKur() (satır 1507)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tusKur-2.md)

```javascript
// Doom tuslarini sunucu ayarlarina kurar.
// tam = false (mod acilirken / giriste): yalnizca eksik tuslari ekler, kurulu olana dokunmaz.
// tam = true  (kur): CFG.tuslar'a gore yeniden dizer: istenen tus bossa oraya tasir, "" olanlari siler,
//                   artik kullanilmayan eski "tus" kayitlarini temizler.
// Donus: rapor ya da null (bu Mappet scriptten tus ekleyemiyor).
function tusKur(c, tam)
{
    var s = c.getServer();
    var id = scriptKimlik(c);
    var d;

    try { d = tusOku(s, id); } catch (err) { return null; }

    var rapor = { plan: {}, eklendi: [], tasindi: [], yedek: [], atanamadi: [], silindi: [] };
    var plan = rapor.plan;
    var alinan = {};             // tus -> fonksiyon
    var fnler = [], fn, i, kod;

    for (fn in CFG.tuslar)
    {
        if (CFG.tuslar.hasOwnProperty(fn) && TUS_ISLEV.hasOwnProperty(fn)) fnler.push(fn);
    }

    function bos(k)
    {
        return k > 0 && !d.dolu[k] && alinan[k] === undefined;
    }

    function al(f, k)
    {
        plan[f] = k;
        alinan[k] = f;
    }

    // 1) Kurulu olanlar yerinde kalir (tam'da yalnizca zaten istenen tustaysa)
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        if (CFG.tuslar[fn] === "" || d.bizim[fn] === undefined) continue;
        if (!tam || d.bizim[fn] === tusKodu(CFG.tuslar[fn])) al(fn, d.bizim[fn]);
    }

    // 2) Eksikler istedikleri tusu alir (bos ya da eski "tus" kaydiysa)
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        if (CFG.tuslar[fn] === "" || plan[fn] !== undefined) continue;

        kod = tusKodu(CFG.tuslar[fn]);

        if (bos(kod)) al(fn, kod);
    }

    // 3) Kalanlar: once eski yerleri, sonra yedek tuslar
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

```
