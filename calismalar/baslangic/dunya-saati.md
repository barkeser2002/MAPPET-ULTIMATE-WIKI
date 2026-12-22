# Çalışma B11: Dünya saati ve hava durumu

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dunya-saati-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [zamanlama kopya kâğıdı](../../kopya-kagidi/zamanlama.md)

## Görev

Oyundaki saati ve havayı söyleyen bir script yaz: `Saat 18:05 (akşam), yağmurlu`.

- Saat ve dakika iki basamaklı görünsün: `07:03`.
- Gün bölümü yazılsın: sabah, öğle, akşam, gece.

## İpuçları

- `dunya.getTime()` tick verir; bir gün 24000 tick'tir. Saat 0 tick'te 06:00'dır.
- Bir oyun saati 1000 tick'tir. Dakika, saatten artan kısımdır.
- Değer 24000'i geçebilir; önce `% 24000` ile o günün içine indir.

## Çözüm

```javascript
function ikiHane(n)
{
    return n < 10 ? "0" + n : String(n);
}

function bolum(saat)
{
    if (saat >= 5 && saat < 11) return "sabah";
    if (saat >= 11 && saat < 17) return "öğle";
    if (saat >= 17 && saat < 21) return "akşam";

    return "gece";
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var dunya = c.getWorld();
    var tick = dunya.getTime() % 24000;
    var dakika = Math.floor(tick * 60 / 1000) + 6 * 60;       // gün içindeki toplam dakika
    var saat = Math.floor(dakika / 60) % 24;

    var hava = dunya.isRaining() ? "§9yağmurlu" : "§eaçık";

    p.send("§7Saat §f" + ikiHane(saat) + ":" + ikiHane(dakika % 60)
        + " §7(" + bolum(saat) + "), " + hava);
}
```
