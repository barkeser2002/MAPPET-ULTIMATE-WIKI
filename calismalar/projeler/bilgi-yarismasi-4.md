# Proje P5: Sohbette bilgi yarışması

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](bilgi-yarismasi-3.md) · [sonraki](bilgi-yarismasi-5.md)

## Adım 3: cevabı yakalama

```javascript
function sade(s)
{
    return String(s).toLowerCase().replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").trim();
}

// player_chat tetikleyicisi
function sohbet(c)
{
    var p = c.getSubject(), y = durum();

    if (!y || !y.acik || !p || !p.isPlayer()) return;

    var cevap = sade(c.getValue("message") || ""), dogru = false;

    y.sorular[y.no].c.forEach(function (d) { if (sade(d) === cevap) dogru = true; });

    if (!dogru) return;

    var ad = String(p.getName());

    y.puan[ad] = (y.puan[ad] || 0) + 1;
    kapat(c, y);
    c.scheduleScript(1, function (e)
    {
        e.send("§a" + ad + " bildi! §7(puanı " + y.puan[ad] + ")");
    });
}
```

`!y` denetimi ilk sırada: yarışma yokken bu script her sohbet mesajında çalışır ve tek karşılaştırmayla çıkar. Duyuru bir tick sonra gider ki sohbette oyuncunun cevabının **altında** görünsün.

## Adım 4: bitiş

```javascript
function bitir(c, y)
{
    mappet.set("yarisma", null);

    var liste = Object.keys(y.puan).sort(function (a, b) { return y.puan[b] - y.puan[a]; });

    if (liste.length === 0) { c.send("§7Yarışma bitti, kimse puan alamadı."); return; }

    c.send("§6§lYarışma bitti!");

    for (var i = 0; i < Math.min(3, liste.length); i++)
    {
        c.send("§7" + (i + 1) + ". §f" + liste[i] + " §e" + y.puan[liste[i]]);
    }

    var birinci = c.getServer().getPlayer(liste[0]);

    if (birinci) birinci.giveItem(mappet.createItem("minecraft:diamond", 3));
}

function iptal(c)
{
    mappet.set("yarisma", null);
    c.send("§eYarışma iptal edildi.");
}
```
