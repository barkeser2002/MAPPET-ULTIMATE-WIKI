# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](tetikleyiciler-2.md) · [sonraki](tetikleyiciler-4.md)

## Kap açma ve bloğa sol tık

`block_click`, `player_open_container` ve `player_close_container` Mappet 1.3.38'den itibaren sunucuda da çalışacak biçimde yazıldı. Daha eski sürümlerde yalnızca oyunun içinde açılan dünyada (tek oyunculu, LAN) çalışır, ayrı çalışan sunucuda hiç gelmez. Eski sürümde sandık açılışı için `block_interact`, blok için `block_break` kullan.

Yeni hali gerçek oyunda denendi, ama ayrı çalışan (dedicated) sunucuda henüz denenmedi; üstüne iş kurmadan önce kendi sunucunda bir kez dene.

```javascript
function main(c)
{
    var p = c.getSubject();
    var kap = c.getValue("inventory");

    if (!p || !p.isPlayer() || !kap) return;    // üretim masası gibi kaplarda gelmeyebilir

    var x = c.getValue("x");
    var yer = x === null ? "yeri bilinmiyor" : x + " " + c.getValue("y") + " " + c.getValue("z");

    c.send("§7" + p.getName() + " bir kap açtı: " + yer);
}
```

- `x`, `y`, `z` yalnızca tek sandıkta gelir. Çift sandık, ender sandığı ve fırın gibi kaplarda gelmez.
- Koda göre oyuncu kendi envanterini (E) kapatınca da `player_close_container` gelir; `inventory` o zaman oyuncunun envanteridir. Açarken `player_open_container` gelmez.
- Kap tetikleri iptal edilemez. Sandığı açtırmamak için `block_interact` içinde `c.cancel()` kullan.

## Tetik zinciri

Bir tetikleyici aynı anda başka tetikleyicileri başlatıyorsa (vuruşta hasar veren script gibi) iç içe en çok dört tetik çalışır; beşincisi atlanır ve sunucu günlüğüne `Ic ice tetik siniri` uyarısı düşer (Mappet 1.3.11 ve üstü).
