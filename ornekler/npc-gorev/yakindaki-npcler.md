# Örnek: Yakındaki NPC'ler aracı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](yakindaki-npcler-2.md)

**Düzey:** Orta · **Dosya:** [yakindaki-npcler.js](../../raw/ornekler/npc-gorev/yakindaki-npcler.js)

Duvarın içinde kalan, iki kez konmuş ya da yanlış durumda duran NPC'yi bulmak için. Liste kimlik, durum, can ve uzaklık gösterir; seçili NPC'ye tek tıkla işlem yapılır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `yakindaki-npcler`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| Sohbet | `/mp script exec @s yakindaki-npcler` | `main` | - |

- Tetikleyici gerekmez. Komut yönetici yetkisi ister; pencere bu yüzden sıradan oyuncuya açılmaz.

## Kod

```javascript
/*
 * yakindaki-npcler.js
 * Harita yapımcısı için araç: çevredeki NPC'leri listeler; ışınlar, iyileştirir, durumunu değiştirir, siler.
 *
 * Çalıştırma: /mp script exec @s yakindaki-npcler
 */

var YARICAP = 48;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    ac(c, p, "", "");
}

// Çevredeki NPC'ler, yakından uzağa. haric: az önce silinen (bu tikte hâlâ listede görünür)
function topla(c, p, haric)
{
    var y = p.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, YARICAP);
    var npcler = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && String(v.getUniqueId()) !== haric) npcler.push({ npc: v, uzak: uzaklik(y, v.getPosition()) });
    }

    return npcler.sort(function (a, b) { return a.uzak - b.uzak; });
}
```
