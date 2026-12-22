# lokianimasyon.js — yeniDurum() (satır 1247)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA D\u00d6NG\u00dc
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, t: 0, faz: 0,
        ucusSure: 0, inisKalan: 0, slamKalan: 0, havada: false, onceUcuyordu: false, minVy: 0, sonYukselis: -99999,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: null, sonNbt: "",
        baz: null, tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0,
        kopyalar: [], sars: 0, halkaBas: -1, halkaX: 0, halkaY: 0, halkaZ: 0
    };
}
```
