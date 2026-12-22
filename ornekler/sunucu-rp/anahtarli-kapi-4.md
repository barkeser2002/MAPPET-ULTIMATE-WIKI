# Örnek: Anahtarlı kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](anahtarli-kapi-3.md) · [sonraki](anahtarli-kapi-5.md)

## Kod (devam)

```javascript
function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kilitle" && m !== "!anahtar" && m !== "!kilitac") return;

    c.cancel();

    var bakis = p.rayTraceBlock(5), yer = null;

    if (bakis.isBlock())
    {
        var b = bakis.getBlock(), blok = c.getWorld().getBlock(b.x, b.y, b.z), id = String(blok.getBlockId());

        if (KAPI.test(id)) yer = kapiAnahtari(p.getDimension(), id, blok.getMeta(), b.x, b.y, b.z);
    }

    if (!yer) { p.send("§7Önce bir kapıya bak."); return; }

    islem(c, p, m, yer);
}

function islem(c, p, m, yer)
{
    var hepsi = oku(c), kilit = hepsi[yer], st = p.getStates();

    if (m === "!kilitle")
    {
        if (kilit) { p.send("§cBu kapı zaten kilitli."); return; }

        kilit = hepsi[yer] = { sahip: String(p.getUniqueId()), no: "K" + Math.floor(Math.random() * 1e9) };
        yaz(c, hepsi);
        anahtarVer(p, kilit.no, yer);
        p.send("§aKapı kilitlendi, anahtarı aldın.");
        return;
    }

    var sahip = kilit && kilit.sahip === String(p.getUniqueId());

    // Yetkili sahipsiz kalan kilidi kaldırabilir ama anahtar bastıramaz
    if (!sahip && !(kilit && m === "!kilitac" && st.getNumber("rp_yetkili") === 1)) { p.send("§cBu kapının sahibi değilsin."); return; }
    if (m === "!kilitac") { delete hepsi[yer]; yaz(c, hepsi); p.send("§7Kilit kaldırıldı."); return; }
    if (st.getNumber(PARA) < KOPYA_UCRETI) { p.send("§cAnahtar kopyası " + KOPYA_UCRETI + " TL."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - KOPYA_UCRETI);
    anahtarVer(p, kilit.no, yer);
    p.send("§aAnahtar kopyalandı.");
}
```
