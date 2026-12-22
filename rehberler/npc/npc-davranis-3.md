# Rehber: NPC davranışını ayarlama

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](npc-davranis-2.md)

Düşman seçimi: kime saldırılacağına script karar veriyorsa bir süzgeç yaz. `npcherobrinewhitegoku.js` şunları düşman sayar: düşman mob listesindeki varlıklar, ayarda adı geçen NPC şablonları ve hedefi bir oyuncu ya da birlikten biri olan her canlı. Oyuncular ve kendi birliği hiçbir zaman düşman değildir.

```javascript
function dusmanMi(e, birlikKimlikleri)
{
    if (!e || e.isPlayer() || !e.isLivingBase() || e.getHp() <= 0) return false;

    var hedef = e.getTarget();

    if (!hedef) return false;
    if (hedef.isPlayer()) return true;

    return birlikKimlikleri.indexOf(String(hedef.getUniqueId())) >= 0;
}
```

Dikkat edilecekler:

- `setTarget` yalnızca hedefi verir; NPC'nin saldırabilmesi için şablonunda hasarı ve saldırı ayarları olmalı.
- `follow` ad ya da seçici alır, varlık nesnesi almaz.

- Yapay zekâ kapalıyken (`setAIEnabled(false)`) NPC ne yürür ne döner; sahne süsü olarak sabit durması için kullanılır.
- Ayarları üretimden hemen sonra, tek seferde yap. Her tick yeniden yazmak NPC'nin durum paketini yakındaki herkese yeniden gönderir.

Kaynak scriptler: `birak.js`, [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md), [`sessizbotgokuwhite.js`](../../root-scripts/sessizbotgokuwhite/index.md), `knullarmy.js`
