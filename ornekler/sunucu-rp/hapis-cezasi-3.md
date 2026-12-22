# Örnek: Hapis cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](hapis-cezasi-2.md) · [sonraki](hapis-cezasi-4.md)

## Kod (devam)

```javascript
function koy(h, dk, sebep)
{
    h.getStates().setNumber("rp_hapis", dk * 60);                  // kalan saniye
    h.getStates().setString("rp_hapis_sebep", sebep.slice(0, 100));
    h.getStates().reset("rp_kelepce");                             // kelepce.js kullanıyorsan
    tasi(h, HUCRE);
    h.sendSubtitle("§7" + sebep.slice(0, 40));
    h.sendTitle("§c" + dk + " dakika hapis");
}

function birak(h)
{
    h.getStates().reset("rp_hapis");
    h.getStates().reset("rp_hapis_sebep");
    tasi(h, CIKIS);
    h.sendTitle("§aSerbestsin");
}

// Frequency 20: saniyede bir. Çevrimdışı oyuncu listede olmadığı için süresi durur
function say(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates(), kalan = st.getNumber("rp_hapis");

        if (kalan <= 0) continue;
        if (kalan <= 1) { birak(p); continue; }

        st.setNumber("rp_hapis", kalan - 1);

        var s = p.getPosition(), dx = s.x - HUCRE.x, dz = s.z - HUCRE.z;

        // Kaçış, ışınlanma ya da ölüp doğma: hücreye geri
        if (p.getDimension() !== HUCRE.boyut || Math.sqrt(dx * dx + dz * dz) > HUCRE.yaricap || Math.abs(s.y - HUCRE.y) > 4) tasi(p, HUCRE);

        p.sendActionBar("§7Kalan ceza: §f" + Math.floor(kalan / 60) + ":" + ("0" + Math.floor(kalan % 60)).slice(-2) + " §8" + st.getString("rp_hapis_sebep"));
    }
}
```

## Ayarlar

- `HUCRE`: hücrenin boyutu, ortası ve `yaricap`ı. Oyuncu ortadan bu kadar uzaklaşırsa ya da 4 bloktan fazla yükselir veya alçalırsa geri konur.
- `CIKIS`: süre bitince gidilen yer.
- `EN_COK_DK`: verilebilecek en uzun ceza.
