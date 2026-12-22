# itaatamasyali.js — hedefDegistir() (satır 356)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefDegistir(c, sahip, hedef)
{
    var states = hedef.getStates();
    var simdiMs = simdi();

    if (simdiMs - Number(states.getNumber(K_SON)) < BEKLEME_MS) return { hata: "", sessiz: true };

    states.setNumber(K_SON, simdiMs);
    states.add(K_LOOP, 1);

    var liste = kayitOku(c);
    var ad = String(hedef.getName());
    var e = liste[lc(ad)] || { n: ad, by: String(sahip.getName()), t00: simdiMs, t0: simdiMs, faz: "egil", adim: 0, bp: 0, pk: simdiMs, ef: 0 };
    var egikti = Number(states.getNumber(K_AKTIF)) === 1;

    if (egikti)
    {
        // Zaten egikti -> KALK (govde de eski haline doner)
        e.faz = "kalk";
        e.adim = 0;
        e.bp = Number(states.getNumber(K_PITCH));

        pozKaldir(hedef, states);
    }
    else
    {
        // Egik degildi -> EGIL (bakis yonunu ve eski pitch'i hatirla)
        states.setNumber(K_AKTIF, 1);
        states.setNumber(K_YAW, Number(hedef.getYaw()));
        states.setNumber(K_PX, Number(hedef.getPosition().x));
        states.setNumber(K_PY, Number(hedef.getPosition().y));
        states.setNumber(K_PZ, Number(hedef.getPosition().z));
        states.setNumber(K_PITCH0, Number(hedef.getPitch()));
        states.setNumber(K_PITCH, Number(hedef.getPitch()));

        e.faz = "egil";
        e.adim = 0;
        e.bp = Number(hedef.getPitch());
        e.by = String(sahip.getName());
        e.t00 = simdiMs;
        e.t0 = simdiMs;

        efekt(hedef, "basla");

        if (A.bildir)
        {
            try { hedef.sendTitleDurations(5, 40, 15); hedef.sendTitle(SS + "6" + SS + "l\u0130TAAT"); } catch (err) {}
        }

        // Kafa inerken govde de egilsin
        pozVer(hedef, states);
    }

    liste[lc(ad)] = e;
    kayitYaz(c, liste);
    loopBaslat(c);

    return { hata: "", ad: ad, egik: !egikti };
}
```
