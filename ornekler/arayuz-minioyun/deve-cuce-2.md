# Örnek: Deve cüce

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](deve-cuce.md) · [sonraki](deve-cuce-3.md)

## Kod

```javascript
// DEVE CÜCE - "CÜCE" yazınca eğil, "DEVE" yazınca ayakta kal. Şaşıran elenir, tur ilerledikçe süre kısalır.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş. Oyuncular önce ALAN içine girer.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var ALAN = [-10, 60, -10, 10, 75, 10];       // x1, y1, z1, x2, y2, z2 (küçükten büyüğe)
var CIKIS = [0, 64, 20];                     // elenenlerin gönderildiği yer
var ILK_SURE = 40, EN_KISA = 14;             // tepki süresi (tick), her tur 2 tick kısalır
var ARA = 16;                                // iki komut arası (tick)
var ZOR_TUR = 5;                             // bu turdan sonra "DEĞİL"li komutlar da gelir
var EN_AZ = 2;                               // başlamak için gereken oyuncu

var KOMUT = [
    { yazi: "§6§lDEVE", egil: false }, { yazi: "§b§lCÜCE", egil: true },
    { yazi: "§6§lDEVE §c§lDEĞİL", egil: true, zor: true }, { yazi: "§b§lCÜCE §c§lDEĞİL", egil: false, zor: true }
];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("cuce.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("cuce.oyun", s ? JSON.stringify(s) : null); }

function icerde(p)
{
    var k = p.getPosition();

    return p.getDimension() === BOYUT && k.x >= ALAN[0] && k.x <= ALAN[3] + 1 && k.y >= ALAN[1] && k.y <= ALAN[4] &&
        k.z >= ALAN[2] && k.z <= ALAN[5] + 1;
}
```
