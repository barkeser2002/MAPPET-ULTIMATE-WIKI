# Örnek: Günlük ödül takvimi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](gunluk-odul-takvimi-2.md) · [sonraki](gunluk-odul-takvimi-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "al") return;

    var d = durum(p), st = p.getStates();

    if (d.aldi) return;                                    // düğmeye iki kez basıldı

    var o = ODULLER[d.seri % ODULLER.length];

    st.setNumber("rp_gunluk_gun", bugun());
    st.setNumber("rp_gunluk_seri", d.seri + 1);
    st.setNumber(PARA, st.getNumber(PARA) + o.para);

    if (o.esya) p.giveItem(mappet.createItem(o.esya[0], o.esya[1]), true, true);

    p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1);
    p.send("§a" + (d.seri + 1) + ". gün ödülü alındı: §f" + o.para + " TL" + (o.esya ? " ve eşya" : ""));
    menuAc(c, p);
}
```

## Ayarlar

- `ODULLER`: her satır bir gün. `para` zorunlu, `esya` isteğe bağlıdır. Menü yedi sütuna göre dizilir; gün sayısını değiştirirsen `menuAc` içindeki konumları da ayarla.
- `SAAT_FARKI`: günün gece yarısı değişmesi için UTC farkı. Türkiye için 3.

## Nasıl çalışır

- Son alma zamanı değil gün numarası saklanır. Bu yüzden 23.59'da alan oyuncu 00.01'de yeni günün ödülünü alabilir ve saati her gün ileri kaymaz.
- Kapalı düğmeyi istemci yine de gönderebilir. `handler` bu yüzden menüdeki duruma güvenmez, `durum(p)` ile state'i yeniden okur.
- Gün, ödül verilmeden önce state'e yazılır; düğmeye iki kez basmak ikinci ödülü vermez.

## Geliştirme fikirleri

- Seri 30 güne ulaşınca özel bir unvan ver.
- Bir gün kaçıranın serisini para karşılığı koruyan bir düğme ekle.
