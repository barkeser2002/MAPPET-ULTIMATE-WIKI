# SSS: Tetikleyici ve sohbet sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 5/5 · [önceki](tetikleyici-ve-sohbet-sorunlari-4.md)

## Oyuncu ölünce entity_death çalışmıyor

Oyuncunun ölümü ayrı bir tetikleyicidir: `player_death`. `entity_death` geri kalan canlılar içindir. İkisinde de subject ölen, object öldürendir; öldüren yoksa (düşme, lav) object boş gelir.

## player_login içindeki başlık görünmüyor

Tetikleyici, oyuncunun ekranı daha yüklenirken çalışır. Başlığı ve menüyü bir iki saniye geciktir:

```javascript
function main(c)
{
    var ad = String(c.getSubject().getName());

    c.scheduleScript(40, function (e)
    {
        var p = e.getServer().getPlayer(ad);

        if (p) p.sendTitle("§6Hoş geldin!");
    });
}
```

Sohbet mesajında bu sorun olmaz; onu hemen yollayabilirsin.
