# Örnek: Oyuncu istatistikleri

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](oyuncu-istatistik-2.md) · [sonraki](oyuncu-istatistik-4.md)

## Kod (devam)

```javascript
// Frequency 600 = yarım dakikada bir herkesi kaydet
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) kaydet(hepsi.get(i));
}

function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) kaydet(p);
}

function profil(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!profil") return;

    c.cancel();

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : p;

    if (!h) { p.send("§cOyuncu çevrimdışı."); return; }

    kaydet(h);

    var d = oku(h), oran = d.olum ? (d.oyuncuOldurme / d.olum).toFixed(2) : String(d.oyuncuOldurme);

    p.send("§6" + h.getName());
    p.send("§7Kırılan blok: §f" + d.kirma + " §7Yaratık: §f" + d.oldurme);
    p.send("§7Oyuncu öldürme: §f" + d.oyuncuOldurme + " §7Ölüm: §f" + d.olum + " §7Oran: §f" + oran);
}
```

## Ayarlar

- `KAYIT`: istatistiğin durduğu state adı.
- `SURUM`: kayıt biçiminin sürümü. Biçimi değiştirince artır ve eski kaydı `yukselt` içinde yeniye çevir.
- `BOS`: bütün alanlar ve ilk değerleri. Yeni sayaç eklerken önce buraya yaz.

## Nasıl çalışır

- Her blokta JSON okuyup yazmak pahalıdır. `say` sayıları `mappet.set` ile bellekte biriktirir, `kaydet` yarım dakikada bir ve çıkışta state'e ekler. Sunucu çökerse en çok son yarım dakika kaybolur.
- `player_death` ve `entity_death` olaylarında `getObject()` öldürendir. Düşme, boğulma ve `/kill` ölümlerinde öldüren olmadığı için null döner, kullanmadan önce denetlenir.
