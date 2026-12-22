# Örnek: Bakım modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](bakim-modu.md) · [sonraki](bakim-modu-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!bakim") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var st = c.getServer().getStates();

    if (ek[1] === "kapat")
    {
        st.reset(ANAHTAR);
        p.send("§aBakım bitti, herkes girebilir.");
    }
    else if (ek[1] === "ac" && /^\d{1,4}$/.test(ek[2] || "30"))
    {
        var tur = (Number(mappet.get("bakim.tur")) || 0) + 1;

        mappet.set("bakim.tur", tur);
        st.setNumber(ANAHTAR, 1);                                 // geri sayım sürerken de yeni giriş olmaz
        say(c, parseInt(ek[2] || "30", 10), tur);
    }
    else p.send("§7Kullanım: §f!bakim ac [saniye] §7ya da §f!bakim kapat");
}

// Her saniye bir azalır; bakım kapatılırsa ya da yeni bir geri sayım başlarsa eskisi durur
function say(c, kalan, tur)
{
    if (c.getServer().getStates().getNumber(ANAHTAR) !== 1 || Number(mappet.get("bakim.tur")) !== tur) return;

    if (kalan <= 0) { bosalt(c); return; }

    if (kalan % 10 === 0 || kalan <= 5)
    {
        var hepsi = c.getServer().getAllPlayers();

        for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send("§c[Bakım] §f" + kalan + " saniye sonra sunucu bakıma giriyor.");
    }

    c.scheduleScript(20, function (e) { say(e, kalan - 1, tur); });
}
```
