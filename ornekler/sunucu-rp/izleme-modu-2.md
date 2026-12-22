# Örnek: İzleme modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](izleme-modu.md) · [sonraki](izleme-modu-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!izle") return;

    c.cancel();

    // Bitirmek yetki istemez: yetkisi izlerken alınan kişi de geri dönebilmeli
    if (String(ek[1] || "").toLowerCase() === "bitir") { bitir(p); return; }
    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h || h.isSame(p)) { p.send("§7Kullanım: §f!izle <oyuncu> §7ya da §f!izle bitir"); return; }
    if (!gecilir(p.getDimension(), h.getDimension())) { p.send("§cÖzel boyutlar arasında izleme yapılamaz."); return; }

    izle(p, h);
}

// setDimension yalnız -1, 0 ve 1 kabul eder; dönüş de gerektiği için iki yönü de sına
function gecilir(a, b)
{
    return a === b || (Math.abs(a) <= 1 && Math.abs(b) <= 1);
}

function izle(p, h)
{
    var st = p.getStates(), pos = p.getPosition(), hp = h.getPosition();

    // Zaten izliyorsa ilk yeri koru: hedef değiştirmek dönüş noktasını bozmasın
    if (!String(st.getString(ANAHTAR)))
    {
        st.setString(ANAHTAR, JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), mod: p.getGameMode() }));
    }

    p.setGameMode(3);

    if (p.getDimension() !== h.getDimension()) p.setDimension(h.getDimension());

    p.dismount();
    p.setPosition(hp.x, hp.y + 1, hp.z);
    p.send("§7İzleniyor: §f" + h.getName() + " §7bitirmek için §f!izle bitir");
    mappet.getLogger().info("izleme: " + p.getName() + " -> " + h.getName());
}
```
