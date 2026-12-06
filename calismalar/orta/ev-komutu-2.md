# Çalışma O4: Sohbet komutu: ev noktası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ev-komutu.md) · [sonraki](ev-komutu-3.md)

## Çözüm

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var msg = String(c.getValue("message") || "").trim().toLowerCase();

    if (msg.indexOf("!ev") !== 0) return;                    // bizim komut değil
    if (msg.length > 3 && msg.charAt(3) !== " ") return;     // "!evim" gibi başka bir kelime

    c.cancel();

    var alt = msg.substring(3).trim();

    if (alt === "") git(p);
    else if (alt === "koy") koy(p);
    else if (alt === "sil") sil(p);
    else p.send("§7Kullanım: §f!ev §7| §f!ev koy §7| §f!ev sil");
}

function koy(p)
{
    var pos = p.getPosition();
    var ev = { x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension() };

    p.getStates().setString("ev_konum", JSON.stringify(ev));
    p.send("§aEv noktası kaydedildi.");
}

function sil(p)
{
    p.getStates().reset("ev_konum");
    p.send("§7Ev noktası silindi.");
}
```

```javascript
function evOku(p)
{
    var ham = String(p.getStates().getString("ev_konum"));

    if (!ham) return null;

    try
    {
        var ev = JSON.parse(ham);

        if (typeof ev.x === "number" && typeof ev.y === "number" && typeof ev.z === "number") return ev;
    }
    catch (e) {}

    return null;
}

function git(p)
{
    var ev = evOku(p);

    if (!ev) { p.send("§cEv noktan yok. Önce §f!ev koy §cyaz."); return; }
    if (ev.boyut !== p.getDimension()) { p.send("§cEvin başka bir boyutta."); return; }

    p.setPosition(ev.x, ev.y, ev.z);
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);
    p.send("§aEvine döndün.");
}
```
