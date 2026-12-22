# eldrixkorku.js — yap_etki() (satır 1625)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yap_etki-2.md)

```javascript
function yap_etki(c, h, p)
{
    var ad = String(h.getName());
    var e = bulAd(ETKILER, p.etki);
    var sureTick = Math.max(2, Math.round(say(p.sure, 10) * 20));
    var sev = Math.max(1, Math.round(say(p.seviye, 1)));

    if (e.pot)
    {
        iksirSurdur(c, h, e.pot, sureTick, sev - 1);
    }
    else if (e.ozel === "don" || e.ozel === "don_h" || e.ozel === "kamera")
    {
        var kilitTick = Math.min(sureTick, MAKS_KILIT_SN * 20);
        var st = h.getStates();
        var no = Number(st.getNumber("korku_donma_no")) + 1;

        st.setNumber("korku_donma_no", no);
        kilitUygula(h, e.ozel !== "kamera", e.ozel !== "don_h");

        // Süre dolunca kilidi kaldır (DURDUR'dan bağımsız çalışır; takılı kalmayı önler)
        sonra(c, kilitTick, function (ev)
        {
            var hh = oyuncuBul(ev, ad);

            if (hh !== null && Number(hh.getStates().getNumber("korku_donma_no")) === no) kilitKaldir(hh);
        });
    }
    else if (e.ozel === "titre")
    {
        var adimlar = Math.max(1, Math.round(sureTick / 2));

        dongu(c, ad, 2, adimlar, function (i, ev, hh)
        {
            try
            {
                hh.addMotion((Math.random() - 0.5) * 0.06 * sev, 0, (Math.random() - 0.5) * 0.06 * sev);
                hh.setRotations(
                    Number(hh.getPitch()) + (Math.random() - 0.5) * 2.4 * sev,
                    Number(hh.getYaw()) + (Math.random() - 0.5) * 3 * sev,
                    Number(hh.getYawHead()) + (Math.random() - 0.5) * 3 * sev
                );
            }
            catch (err) {}
```
