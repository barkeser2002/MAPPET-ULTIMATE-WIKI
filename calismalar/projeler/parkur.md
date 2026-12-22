# Proje P6: Parkur

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](parkur-2.md)

**Düzey:** proje · **Süre:** 2 saat · **Önce oku:** [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md), [ışınlanma](../../rehberler/hareket/isinlanma.md) · **Önceki:** [H5](../hata-avi/cift-dongu.md), [O8](../orta/siralama-tablosu.md)

## Ne yapacağız

Oyuncu başlangıç noktasına basınca saati başlayan, ara noktaları sırayla geçmesi gereken, düşünce son ara noktaya dönen ve bitişte süresini kaydeden bir parkur.

## Tasarım

- Parkur bir dizi noktadır: ilk nokta başlangıç, son nokta bitiş, aradakiler ara nokta. Tek dizi, tek kural: "sıradaki noktaya gel".
- Her oyuncunun kendi döngüsü var ve yalnızca parkurdayken döner. Parkurda kimse yokken hiçbir şey çalışmaz.
- Oyuncunun durumu kapanışla taşınan bir nesne. Çıkıp girerse parkur baştan başlar; saklamaya gerek yok.
- Süre `Date.now()` ile ölçülür, tick sayarak değil. Sunucu yavaşlayınca tick sayacı oyuncunun lehine yanlış ölçerdi.

## Adım 1: noktalar

```javascript
var NOKTA = [
    { x: 100.5, y: 70, z: 200.5 },       // başlangıç
    { x: 118.5, y: 74, z: 200.5 },
    { x: 118.5, y: 80, z: 222.5 },
    { x: 100.5, y: 85, z: 222.5 }        // bitiş
];

var YARICAP = 1.6, DUSME_Y = 66;

function yakin(p, n)
{
    var s = p.getPosition(), dx = s.x - n.x, dz = s.z - n.z;

    return Math.abs(s.y - n.y) < 2 && dx * dx + dz * dz < YARICAP * YARICAP;
}

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000), kesir = Math.floor(ms % 1000 / 10);

    return Math.floor(sn / 60) + ":" + (sn % 60 < 10 ? "0" : "") + (sn % 60)
        + "." + (kesir < 10 ? "0" : "") + kesir;
}
```

`yakin` yatayda daire, dikeyde bant denetler. Zıplayarak geçen oyuncu da sayılsın diye dikey pay geniş tutuldu.
