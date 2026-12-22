# Örnek: Oyuncudan oyuncuya fatura

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](fatura.md) · [sonraki](fatura-3.md)

## Kod (devam)

```javascript
function kes(c, p, ad, s, aciklama)
{
    var tutar = /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;

    if (!ad || tutar < 1) { p.send("§7Kullanım: §f!fatura <oyuncu> <tutar> <açıklama>"); return; }

    var hedef = c.getServer().getPlayer(ad);

    if (!hedef || hedef.isSame(p)) { p.send("§cOyuncu bulunamadı."); return; }
    if (p.getDimension() !== hedef.getDimension() || !p.isEntityInRadius(hedef, UZAKLIK)) { p.send("§cMüşteri yanında değil."); return; }

    // Üstüne yazma: müşteri küçük faturayı öderken araya büyük bir fatura sokulamasın
    if (bekleyen(hedef)) { p.send("§cMüşterinin bekleyen bir faturası var."); return; }

    aciklama = (aciklama || "hizmet").substring(0, 60);

    mappet.set("fatura." + hedef.getUniqueId(), JSON.stringify({
        kesen: String(p.getUniqueId()), ad: String(p.getName()), tutar: tutar, aciklama: aciklama, bitis: Date.now() + SURE_MS
    }));

    p.send("§7Fatura gönderildi: §f" + tutar + " TL");
    hedef.send("§e" + p.getName() + " sana fatura kesti: §f" + tutar + " TL §7(" + aciklama + ")");
    dugme(hedef, "§a[ÖDE]", "!ode");
    dugme(hedef, "§c[REDDET]", "!odeme-red");
}

// Sohbette tıklanınca oyuncunun ağzından komut yazan düğme
function dugme(p, yazi, komut)
{
    var m = mappet.createCompound();

    m.setString("text", yazi);
    m.setNBT("clickEvent", '{action:"run_command",value:"' + komut + '"}');
    p.sendRaw(m);
}

// Süresi geçmemiş fatura, yoksa null
function bekleyen(p)
{
    var ham = mappet.get("fatura." + p.getUniqueId()), f = ham ? JSON.parse(String(ham)) : null;

    return f && Date.now() <= f.bitis ? f : null;
}
```
