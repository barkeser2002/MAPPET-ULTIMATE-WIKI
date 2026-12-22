# Örnek: Işınlanma isteği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](isinlanma-istegi.md) · [sonraki](isinlanma-istegi-3.md)

## Kod (devam)

```javascript
function iste(c, p, ad, cagir)
{
    var hedef = ad ? c.getServer().getPlayer(ad) : null, st = p.getStates();
    var kalan = st.getNumber("rp_istek_an") + ARA_MS - Date.now();

    if (!hedef || hedef.isSame(p)) { p.send("§7Kullanım: §f!git <oyuncu> §7ya da §f!cagir <oyuncu>"); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye sonra yeniden istek atabilirsin."); return; }
    if (istekOku(hedef)) { p.send("§cBu oyuncunun cevaplamadığı bir istek var, biraz sonra dene."); return; }

    st.setNumber("rp_istek_an", Date.now());
    mappet.set("istek." + hedef.getUniqueId(), JSON.stringify({ kimden: String(p.getUniqueId()), cagir: cagir, bitis: Date.now() + SURE_MS }));

    p.send("§7İstek gönderildi: §f" + hedef.getName());
    hedef.send("§e" + p.getName() + (cagir ? " seni yanına çağırıyor." : " yanına gelmek istiyor."));
    dugme(hedef, "§a[KABUL ET]", "!kabul");
    dugme(hedef, "§c[REDDET]", "!red");
    hedef.playStaticSound("minecraft:block.note.pling", 1, 1.2);
}

function dugme(p, yazi, komut)
{
    var m = mappet.createCompound();

    m.setString("text", yazi);
    m.setNBT("clickEvent", '{action:"run_command",value:"' + komut + '"}');
    p.sendRaw(m);
}
```
