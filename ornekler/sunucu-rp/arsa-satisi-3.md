# Örnek: Arsa satışı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](arsa-satisi-2.md) · [sonraki](arsa-satisi-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!arsa") return;

    c.cancel();

    var pos = p.getPosition(), id = arsaBul(p.getDimension(), Math.floor(pos.x), Math.floor(pos.z)), is = String(ek[1] || "").toLowerCase();

    if (!id) { p.send("§7Bir arsanın içinde değilsin."); return; }

    if (is === "al") al(c, p, id);
    else if (is === "sat") sat(c, p, id);
    else if (is === "ortak" || is === "ayril") ortak(c, p, id, is, ek[2]);
    else bilgi(c, p, id);
}

function bilgi(c, p, id)
{
    var a = ARSALAR[id], k = oku(c)[id];

    p.send("§6" + a.ad + " §8(" + (a.x2 - a.x1 + 1) + "x" + (a.z2 - a.z1 + 1) + ")");
    p.send(k ? "§7Sahibi: §f" + k.ad + " §7Ortaklar: §f" + (k.ortak.join(", ") || "yok") : "§7Satılık: §a" + a.fiyat + " TL §7(§f!arsa al§7)");
}

function al(c, p, id)
{
    var hepsi = oku(c), a = ARSALAR[id], st = p.getStates(), uuid = String(p.getUniqueId());

    if (hepsi[id]) { p.send("§cBu arsa satılmış."); return; }

    var kac = Object.keys(hepsi).filter(function (k) { return hepsi[k].sahip === uuid; }).length;

    if (kac >= KISI_SINIRI) { p.send("§cEn çok " + KISI_SINIRI + " arsa alabilirsin."); return; }
    if (st.getNumber(PARA) < a.fiyat) { p.send("§cYetersiz para. Fiyat: " + a.fiyat + " TL"); return; }

    st.setNumber(PARA, st.getNumber(PARA) - a.fiyat);
    hepsi[id] = { sahip: uuid, ad: String(p.getName()), odenen: a.fiyat, ortak: [] };
    yaz(c, hepsi);
    p.send("§a" + a.ad + " artık senin.");
}
```
