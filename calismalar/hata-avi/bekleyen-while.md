# Hata avı H3: Sunucuyu donduran bekleme

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bekleyen-while-2.md)

**Düzey:** başlangıç · **Konu:** [gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md)

## Hatalı kod

```javascript
function bekle(ms)
{
    var bitis = Date.now() + ms;

    while (Date.now() < bitis) {}
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.sendTitle("§e3");
    bekle(1000);
    p.sendTitle("§e2");
    bekle(1000);
    p.sendTitle("§e1");
    bekle(1000);
    p.sendTitle("§aBAŞLA!");
}
```

## Belirti

Eşyaya tıklanınca sunucudaki herkes 3 saniye donuyor: moblar duruyor, kırılan bloklar geri geliyor, yürüyen oyuncular süre bitince geri çekiliyor. Geri sayım tek bir oyuncu içindi ama bedelini bütün sunucu ödüyor.

## İpucu

Script çalışırken sunucu başka ne yapabilir?

## Neden

Scriptler sunucunun ana iş parçacığında çalışır. Oyunun bir tick'i (oyuncu hareketi, moblar, blok güncellemeleri, öbür scriptler) bu script bitmeden başlayamaz. `while` döngüsü 3 saniye boyunca işlemciyi boşuna döndürür ve bu sürede 60 tick kaybolur.

Süre uzadıkça sonuç ağırlaşır: bağlantılar zaman aşımına uğrar, yeterince uzun sürerse sunucunun bekçisi sunucuyu çökmüş sayıp kapatır.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    say(c, String(p.getName()), 3);
}

function say(c, ad, kalan)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    if (kalan === 0) { p.sendTitle("§aBAŞLA!"); return; }

    p.sendTitle("§e" + kalan);
    c.scheduleScript(20, function (e) { say(e, ad, kalan - 1); });
}
```
