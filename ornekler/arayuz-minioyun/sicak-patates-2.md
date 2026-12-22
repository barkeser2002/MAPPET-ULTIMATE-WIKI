# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](sicak-patates.md) · [sonraki](sicak-patates-3.md)

## Kod

```javascript
// SICAK PATATES - Patatesi vurarak ya da sağ tıkla başkasına ver; süre bitince elinde kalan elenir.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş.
//          vurus -> entity_attacked, sagTik -> player_entity_interact tetikleyicisi (Mappet sunucu ayarları).

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var ALAN = [-12, 60, -12, 12, 80, 12];       // x1, y1, z1, x2, y2, z2 (küçükten büyüğe); dışına çıkan elenir
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var FITIL_EN_AZ = 12, FITIL_EN_COK = 30;     // patlama süresi (saniye), oyunculara söylenmez
var KORUMA = 800;                            // alan kişi bu kadar ms patatesi veremez
var ARALIK = 5;                              // döngü aralığı (tick)
var EN_AZ = 2;                               // başlamak için gereken oyuncu

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("patates.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("patates.oyun", s ? JSON.stringify(s) : null); }

function icerde(p)
{
    var k = p.getPosition();

    return p.getDimension() === BOYUT && k.x >= ALAN[0] && k.x <= ALAN[3] + 1 && k.y >= ALAN[1] && k.y <= ALAN[4] &&
        k.z >= ALAN[2] && k.z <= ALAN[5] + 1;
}
```
