# itaatamasyali.js — ayarOku() (satır 85)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarOku(c)
{
    var st = srv(c);
    var hiz = sn(st, "itaat.s.hiz", EGILME_TICK);

    return {
        pitch: sn(st, "itaat.s.pitch", EGIK_PITCH),
        egilme: hiz,
        kalkma: Math.max(6, Math.round(hiz * KALKMA_TICK / EGILME_TICK)),
        govde: sn(st, "itaat.s.govde", GOVDE_EGIL ? 1 : 0) === 1,
        poz: POZLAR[clamp(sn(st, "itaat.s.poz", Math.max(0, POZLAR.indexOf(POZ_ADI))), 0, POZLAR.length - 1)],
        pozIdx: clamp(sn(st, "itaat.s.poz", Math.max(0, POZLAR.indexOf(POZ_ADI))), 0, POZLAR.length - 1),
        kilit: sn(st, "itaat.s.kilit", HAREKET_KILIDI ? 1 : 0) === 1,
        efekt: sn(st, "itaat.s.efekt", EFEKTLER ? 1 : 0) === 1,
        bildir: sn(st, "itaat.s.bildir", HEDEFE_BILDIR ? 1 : 0) === 1,
        oto: sn(st, "itaat.s.oto", OTO_SURE),
        menzil: sn(st, "itaat.s.menzil", MENZIL)
    };
}
```
