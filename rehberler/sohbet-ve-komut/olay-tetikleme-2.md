# Rehber: Mappet olayı ve durum komutları

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](olay-tetikleme.md)

```javascript
var EMOTELAR = [{ ad: "Selam", olay: "emote_selam" }, { ad: "Otur", olay: "emote_otur" }];

function handler(c)
{
    var p = c.getSubject();
    var son = String(p.getUIContext().getLast() || "");

    if (son.indexOf("em_") !== 0) return;

    var e = EMOTELAR[Number(son.substring(3))];

    if (!e || !e.olay) return;

    c.executeCommand("mp event trigger " + p.getName() + " " + e.olay);
    p.closeUI();
}
```

Düğmelerin kimliği `em_0`, `em_1` diye verilir; menünün kurulumu için bkz. [ilk menü](../arayuz/ilk-menu.md).

Diğer işe yarar Mappet komutları:

- `/mp state set <hedef> <anahtar> <değer>`, `/mp state add ...`, `/mp state clear ...`: komut bloğundan ya da konsoldan state değiştirme. Scriptte doğrudan [state API'si](../veri-saklama/state-temelleri.md) kullanılır.
- `/mp hud setup <oyuncu> <hud>` ve `/mp hud close <oyuncu> [hud]`: HUD sahnesi açıp kapama, bkz. [HUD](../arayuz/hud.md).
- `/mp npc summon <şablon> [durum] [x] [y] [z]`: NPC çağırma; scriptte `world.spawnNpc` kullanılır, bkz. [NPC rehberleri](../npc/index.md).
- `/mp dialogue open <oyuncu> <diyalog>`, `/mp quest accept <oyuncu> <görev>`: diyalog ve görev başlatma.

Komutların tam yazımı oyunda `/mp` yazıp tamamlamaya bakılarak görülür.

Hangi iş nerede yapılmalı:

- Sıralı, görsel olarak düzenlenen akışlar (koşul, bekleme, komut zinciri) olay düğümleriyle rahat kurulur.
- Hesap, döngü, arayüz ve veri işleri scriptte kalmalı.
- İkisini bağlamak için: scriptten olaya `/mp event trigger`, olaydan scripte komut düğümünde `/mp script exec` ya da tetikleyici düğümü.

Kaynak scriptler: `PolatKol.js`, [`codemanemote.js`](../../root-scripts/codemanemote/index.md)
