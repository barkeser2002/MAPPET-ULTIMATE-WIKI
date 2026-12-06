# Hata avı H13: Düşmanı iyileştiren kılıç

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kurban-ozne-2.md)

**Düzey:** orta · **Konu:** [vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md), [tetikleyici değerleri](../../rehberler/esya-tetikleyici/tetikleyici-degerleri.md)

## Hatalı kod

Eşyanın `AttackEntity` tetikleyicisine bağlı: her vuruşta sahibi 2 can kazansın, hedef 3 saniye yavaşlasın.

```javascript
function main(c)
{
    var p = c.getSubject();
    var hedef = c.getObject();

    if (!p || !hedef) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 2));
    hedef.applyPotion(mappet.getPotion("slowness"), 60, 2, false);
    p.sendActionBar("§c+2 can");
}
```

## Belirti

Tam tersi oluyor: vurulan düşman iyileşiyor, kılıcın sahibi yavaşlıyor. Bir moba vurulunca ayrıca hata çıkıyor: "sendActionBar bir fonksiyon değil".

## İpucu

Sağ tık tetikleyicilerinde özne tıklayandır. Vuruşta özne kim?

## Neden

Eşya tetikleyicilerinin çoğunda özne eşyayı tutan oyuncudur. `AttackEntity` istisnadır: özne **vurulan**, object **vuran** olur. Kod sağ tık alışkanlığıyla yazılmış ve ikisini ters almış.

Moba vurulunca çıkan hata da aynı nedenden: özne mob olduğu için oyuncu yöntemi olan `sendActionBar` onda yoktur.

Bu tetikleyici hasar uygulanmadan önce çalışır; `c.getValue("damage")` gelecek hasarı verir ve `c.cancel()` vuruşu iptal eder.

## Düzeltilmiş

```javascript
function main(c)
{
    var hedef = c.getSubject();        // vurulan
    var p = c.getObject();             // vuran: eşyanın sahibi

    if (!hedef || !p || !p.isPlayer() || !hedef.isLivingBase()) return;

    p.setHp(Math.min(p.getMaxHp(), p.getHp() + 2));
    hedef.applyPotion(mappet.getPotion("slowness"), 60, 2, false);
    p.sendActionBar("§c+2 can");
}
```
