# eldrixkorku.js — yap_ekran() (satır 2292)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yap_ekran-2.md)

```javascript
function yap_ekran(c, h, p)
{
    var ad = String(h.getName());
    var sahne = SAHNELER[p.sahne];

    if (sahne === undefined) sahne = SAHNELER["Glitch"];

    var sn = sinirla(say(p.sure, 4), 1, MAKS_KILIT_SN);
    var sureTick = Math.round(sn * 20);
    var ben = c.getSubject();
    var kendi = (ben !== null && ben !== undefined && kucuk(ben.getName()) === kucuk(ad));
    var kilit = (p.kilit !== false) && !kendi;     // kendi üzerinde test ederken kilit yok
    var metin = String(p.metin === undefined ? "" : p.metin);
    var tohum = rint(1, 1000000);
    var satir = metinSatirlari(metin, "x|x|x|x").length;
    var plan = sahne.plan(sureTick, satir);
    var st = h.getStates();
    var no = Number(st.getNumber(K_SAHNE)) + 1;
    var bitis = simdi() + sn * 1000;

    st.setNumber(K_SAHNE, no);
    st.setNumber(K_SAHNE_ACIK, 1);
    st.setNumber(K_KILIT, kilit ? bitis : 0);

    // Kareleri çiz (süre dolunca veya yeni sahne gelince dur)
    dongu(c, ad, plan.t, plan.n, function (i, e, hh)
    {
        var s2 = hh.getStates();

        if (Number(s2.getNumber(K_SAHNE)) !== no) return false;
        if (simdi() >= bitis) return false;

        var ui = mappet.createUI(e, "ekranHandler").paused(false);

        if (kilit) ui.notClosable();

        sahne.yap(ui, i, plan.n, tohum, metin);
        hh.openUI(ui);

        return true;
    });

    // Süre dolunca sahneyi kapat (DURDUR basıldıysa durdurHepsi zaten kapatmıştır)
    jetonluSonra(c, ad, sureTick, function (e)
    {
        var hh = oyuncuBul(e, ad);

        if (hh === null || Number(hh.getStates().getNumber(K_SAHNE)) !== no) return;

        sahneSonlandir(hh);
```
