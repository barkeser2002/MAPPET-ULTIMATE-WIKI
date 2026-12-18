# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

4. Doombot için panoda `doombot` adlı bir NPC şablonu olmalıdır (`default` durumu, yapay zekâ açık). Yoksa `illusion` şablonu denenir.

## Tuşlar
Varsayılanlar (`CFG.tuslar`): G mod aç / kapa (Shift+G ayar paneli), Y uçuş, U uçuş hızı, R Blink, F Shock, Q Blast (basılı tut), E Force Field, V Doombot (Shift+V botları geri çağırır), C Telekinesis, B Portal, Z Mystic Bolt (basılı tut), N Curse, X Death Ray (basılı tut), H Judgment.

- Otomatik kurulan tuşlar kendi fonksiyonunu çağırır ([tus_blink()](tus_blink.md) gibi), hepsi [tusIle()](tusIle.md)'ye gider. Elle kurulmuş eski kayıtlarda [tus()](tus.md) tuş kodunu (`key`) `TUS_FN` tablosunda bulur. HUD harfleri gerçek tuşlardan gelir.
- Mod kapalıyken G dışındaki tuşlar hiçbir şey yapmaz ve Minecraft'taki işlerini yapar. Mod açıkken tuş bypass'ı açıktır: E envanteri açmaz, Q eşya atmaz.
- Tuş değiştirmek için hem `CFG.tuslar`'ı hem sunucu ayarlarındaki kaydı aynı tuşa çek.

## Bağlanacak fonksiyonlar
- [main()](main.md): modu açar ya da kapatır. Eğilerek çağrılırsa ayar panelini açar.
- [modAc()](modAc.md) yalnızca açar, [modKapat()](modKapat.md) yalnızca kapatır.
- [panel()](panel.md): ayar paneli.
- [ucus()](ucus.md): uçuşu açar ya da kapatır. Saniyede Tech harcar.
- [hiz()](hiz.md): uçuş hız kademesi (1, 2, 3, sonra yine 1).
- [blink()](blink.md): Blink, bakılan yere ışınlanma. Magic 10, bekleme 8 tick.
- [shock()](shock.md): Shock, hedefe elektrik verir ve yakındakilere seker. Tech 12, bekleme 16 tick.
- [blast()](blast.md): Blast, şarj edilip fırlatılan patlayan top. Tech 20, bekleme 30 tick. Sürekli.
- [kalkan()](kalkan.md): Force Field, hasarı azaltan ve yaklaşanı iten kalkan. Aç ya da kapa, açıkken saniyede Tech harcar.
