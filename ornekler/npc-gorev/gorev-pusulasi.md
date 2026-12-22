# Örnek: Görev pusulası

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](gorev-pusulasi-2.md)

**Düzey:** Orta · **Dosya:** [gorev-pusulasi.js](../../raw/ornekler/npc-gorev/gorev-pusulasi.js)

Oyuncunun baktığı yöne göre dönen bir ok, hedefin adı ve uzaklığı. Varınca hedefte yalnızca o oyuncunun gördüğü ışık çıkar.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `gorev-pusulasi`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Genel tetikleyiciler | Sunucu: tik | `tik` | 5 |

## Kod

```javascript
/*
 * gorev-pusulasi.js
 * Aktif göreve göre hedefin yönünü ve uzaklığını ekranın altında gösterir.
 *
 * Bağlama: Genel tetikleyiciler > Sunucu: tik -> fonksiyon "tik", Sıklık 5
 * Oyuncu kapatmak isterse: pusula_kapali state'ini 1 yap.
 */

// Yukarıdan aşağı bakılır, koşulu tutan ilk satır gösterilir.
// gorev: Mappet görevi sürüyorsa. state + deger: state o değerdeyse.
var HEDEFLER = [
    { gorev: "kurt_avi",   ad: "Kurt ini",      x: 210,  y: 70, z: -340, boyut: 0 },
    { gorev: "odun_topla", ad: "Köy ormanı",    x: 60,   y: 66, z: 120,  boyut: 0 },
    { state: "degirmen_ipucu", deger: 1, ad: "Eski değirmen", x: 80, y: 66, z: -210, boyut: 0 }
];
var VARDI = 6;                                          // bu kadar yakındayken yazı yerine ışık sütunu çıkar

var OKLAR = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i);
        var h = hedefi(p);

        if (h) goster(p, h);
    }
}
```
