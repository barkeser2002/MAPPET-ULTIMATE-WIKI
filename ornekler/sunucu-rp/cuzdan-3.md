# Örnek: Cüzdan ve para gönderme

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](cuzdan-2.md) · [sonraki](cuzdan-4.md)

## Kod (devam)

```javascript
function yonet(c, p, is, ad, s)
{
    if (!yetkiliMi(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var hedef = ad ? c.getServer().getPlayer(ad) : null;

    if (!hedef || !/^\d{1,9}$/.test(String(s || "")))
    {
        p.send("§7Kullanım: §f!para ver|al|ayarla <oyuncu> <tutar>");
        return;
    }

    var n = tutarOku(s);

    if (is === "ver") yaz(hedef, oku(hedef) + n);
    else if (is === "al") yaz(hedef, oku(hedef) - n);
    else yaz(hedef, n);

    p.send("§7" + hedef.getName() + " yeni bakiyesi: §a" + yazi(oku(hedef)));
    mappet.getLogger().info("cuzdan: " + p.getName() + " " + is + " " + hedef.getName() + " " + n);
}

// Giriş: başlangıç parasını ver, çevrimdışıyken biriken ödemeleri aktar
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!p.getStates().has(PARA)) yaz(p, BASLANGIC);

    var sunucu = c.getServer().getStates();
    var anahtar = "rp_bekleyen." + p.getUniqueId();
    var bekleyen = Math.floor(sunucu.getNumber(anahtar));

    if (bekleyen < 1) return;

    sunucu.reset(anahtar);
    yaz(p, oku(p) + bekleyen);
    p.send("§7Sen yokken hesabına §a" + yazi(bekleyen) + " §7yatırıldı.");
}
```

## Ayarlar

- `BASLANGIC`: ilk girişte verilen para.
- `EN_COK_GONDER`: tek seferde gönderilebilecek en büyük tutar.
- `BIRIM`: tutarın sonuna yazılan para birimi.

## Nasıl çalışır

- `tutarOku` yalnız 1-9 haneli tam sayıyı kabul eder. Eksi tutar göndererek karşı taraftan para çekme böyle engellenir.
- `giris`, oyuncu yokken biriken ödemeleri `rp_bekleyen.<uuid>` sunucu state'inden aktarır. [Oyuncu pazarı](oyuncu-pazari.md) bu yolu kullanır.
