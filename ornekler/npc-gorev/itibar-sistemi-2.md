# Örnek: İtibar sistemi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](itibar-sistemi.md) · [sonraki](itibar-sistemi-3.md)

## Kod (devamı)

```javascript
// baslangic: ilk girişte yazılan puan. olunce: bu fraksiyondan biri ölünce değişen puanlar.
var FRAKSIYONLAR = {
    sehir:  { ad: "Şehir Muhafızları", renk: "§9", baslangic: 150, olunce: { sehir: -40, haydut: 15 } },
    haydut: { ad: "Kızıl Haydutlar",   renk: "§c", baslangic: 50,  olunce: { haydut: -10, sehir: 8 } },
    tuccar: { ad: "Tüccarlar Loncası", renk: "§e", baslangic: 150, olunce: { tuccar: -80, sehir: -20, haydut: 10 } }
};

var KADEMELER = [
    { puan: 0,   ad: "§4Düşman" },
    { puan: 100, ad: "§6Şüpheli" },
    { puan: 200, ad: "§fTanıdık" },
    { puan: 400, ad: "§aDost" },
    { puan: 700, ad: "§bKahraman" }
];
var EN_COK = 999;                                       // 1000 ve üstü varsayılan eşiklerin dışındadır

// Puanı hiç yazılmamış oyuncuda Mappet "baslangic" değerini bilemez, o yüzden ilk girişte yazılır
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    for (var id in FRAKSIYONLAR) p.getStates().setNumber("factions." + id, puan(p, id));
}

function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (!olen || !olen.isNPC() || !vuran || !vuran.isPlayer()) return;

    var f = FRAKSIYONLAR[String(olen.getFaction())];

    if (!f) return;

    for (var id in f.olunce) degistir(vuran, id, f.olunce[id]);
}

function puan(p, id)
{
    var st = p.getStates(), anahtar = "factions." + id;

    return st.has(anahtar) ? st.getNumber(anahtar) : FRAKSIYONLAR[id].baslangic;
}
```
