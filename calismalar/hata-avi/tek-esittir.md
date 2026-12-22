# Hata avı H14: Herkese açılan kapı

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tek-esittir-2.md)

**Düzey:** başlangıç · **Konu:** karşılaştırma · **Önceki:** [A6](../ilk-adimlar/karar-verme.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var rutbe = String(p.getStates().getString("rutbe"));

    if (rutbe = "yetkili")
    {
        p.send("§aHoş geldin yetkili.");
        p.setGameMode(1);
        return;
    }

    p.send("§cBuraya giremezsin.");
}
```

## Belirti

Kapıdan herkes geçiyor. Rütbesi olmayan yeni oyuncu bile yaratıcı kipe alınıyor. Hata mesajı yok.

## İpucu

`if` satırını yüksek sesle oku: "rütbe yetkiliye eşitse" mi diyor, "rütbeyi yetkili yap" mı?

## Neden

Tek `=` atamadır: sağdaki değeri soldaki değişkene koyar ve o değeri verir. Koşul böylece `if ("yetkili")` olur. Boş olmayan her yazı doğru sayılır, yani koşul her oyuncuda doğrudur.

JavaScript bunu hata saymaz, çünkü geçerli bir yazımdır. Sessiz hataların en pahalısı da budur: script çalışır, yalnızca yanlış kişiye çalışır.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var rutbe = String(p.getStates().getString("rutbe"));

    if (rutbe !== "yetkili") { p.send("§cBuraya giremezsin."); return; }

    p.send("§aHoş geldin yetkili.");
    p.setGameMode(1);
}
```
