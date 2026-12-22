# Örnek: Teslim olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](teslim-olan-npc-2.md) · [sonraki](teslim-olan-npc-4.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var secim = String(ctx.getLast() || "");

    if (secim !== "bagisla" && secim !== "konustur" && secim !== "oldur") return;

    var kimlik = String(mappet.get("teslim." + p.getName()) || "");
    var npc = kimlik ? c.getServer().getEntity(kimlik) : null;

    p.closeUI();

    if (!npc || npc.getEntityData().getInt("teslim") !== 1)
    {
        p.send("§7Eşkıya çoktan gitmiş.");       // başka bir oyuncu karar vermiş olabilir
        return;
    }

    npc.getEntityData().setInt("teslim", 2);        // karar verildi: ikinci tıklama ve ikinci oyuncu etkisiz

    var st = p.getStates();

    if (secim === "oldur")
    {
        st.add("vicdan", -10);
        npc.setInvincible(false);
        npc.setAIEnabled(true);                     // yeniden doğarsa donuk doğmasın
        npc.kill();
        return;
    }

    st.add("vicdan", secim === "bagisla" ? 10 : 2);
    p.send("§6[" + AD + "] §f" + (secim === "bagisla" ? "Bunu unutmayacağım, sağ ol!" : SIR));

    if (secim === "konustur") st.setNumber("sandik_yeri_biliniyor", 1);

    kaybol(c, npc);
}

function kaybol(c, npc)
{
    var y = npc.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, y.x, y.y + 1, y.z, 30, 0.3, 0.6, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.endermen.teleport", y.x, y.y, y.z, 0.6, 1.4);
    npc.remove();
}
```

## Ayarlar

- `ESIK`: teslim olma can oranı (0.25 = dörtte bir).
- `SIR`: konuşunca söylediği.
- `handler` içindeki `vicdan` puanları.
