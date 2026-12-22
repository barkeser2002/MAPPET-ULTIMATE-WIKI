# lokipaket.js — yeniDurum() (satır 951)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA DONGU
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, vlat: 0, t: 0, faz: 0,
        inisKalan: 0, selamKalan: 0, havaSure: 0, havadaydi: false, ucustu: false,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: poz_bekle(null), sonNbt: "",
        baz: null, metin: "", animasyon: "", tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0
    };
}
```
