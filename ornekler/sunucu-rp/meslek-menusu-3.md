# Örnek: Meslek seçme menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](meslek-menusu-2.md) · [sonraki](meslek-menusu-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), st = p.getStates();

    if (son === "ayril")
    {
        st.reset(MESLEK);
        st.reset("rp_mesai");
        p.closeUI();
        p.send("§7İşten ayrıldın.");
        return;
    }

    if (son.indexOf("m_") !== 0) return;

    var m = bul(son.substring(2)), kalan = st.getNumber("rp_meslek_an") + BEKLEME_MS - Date.now();

    if (!m || m.izinli) return;                 // kapalı düğme istemcide aşılabilir, burada yine bak

    if (kalan > 0) { p.send("§cYeni iş için " + Math.ceil(kalan / 3600000) + " saat beklemelisin."); return; }

    ata(p, m.id);
    p.closeUI();
}

function ata(p, id)
{
    p.getStates().setString(MESLEK, id);
    p.getStates().setNumber("rp_meslek_an", Date.now());
    p.getStates().reset("rp_mesai");
    p.send("§aYeni mesleğin: §f" + bul(id).ad);
}
```
