# Hata avı H9: Çözülmeyen kilit

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bayat-oyuncu.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var isin = p.rayTrace(20);

    if (!isin || !isin.isEntity() || !isin.getEntity().isPlayer()) return;

    var hedef = isin.getEntity();
    var hp = hedef.getPosition();
    var ad = String(hedef.getName());

    hedef.lockPosition(hp.x, hp.y, hp.z);
    hedef.sendTitle("§b10 saniye donduruldun");

    c.scheduleScript(200, function (e)
    {
        var simdiki = e.getServer().getPlayer(ad);       // o anki nesneyi yeniden bul

        if (!simdiki) return;                             // çevrimdışı: girişte temizlenecek

        simdiki.unlockPosition();
        simdiki.sendActionBar("§aÇözüldün.");
    });
}
```

## Ders

- Gecikmeli çağrıya nesne değil ad (oyuncu) ya da kimlik (NPC, mob) taşı; çalıştığında `getPlayer(ad)` ya da `getEntity(kimlik)` ile yeniden bul.
- Kısa gecikmelerde (1-2 tick) nesneyi taşımak pratikte sorun çıkarmaz; saniyeler süren her şeyde yeniden bul.
- Oyuncu çevrimdışıyken biten etkiler için giriş temizliği gerekir: `player_login` tetikleyicisinde yarım kalan kilidi çöz. Tam çözüm: [O2](../orta/sureli-dondurma.md).
- Aynı tuzak en üstteki değişkende saklanan varlıklar için de geçerlidir: [H6](ortak-degisken.md).
