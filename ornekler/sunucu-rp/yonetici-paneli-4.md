# Örnek: Yönetici paneli

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](yonetici-paneli-3.md) · [sonraki](yonetici-paneli-5.md)

## Kod (devam)

```javascript
function uygula(c, p, h, is, tutar)
{
    var ad = String(h.getName()), st = h.getStates();

    mappet.getLogger().info("panel: " + p.getName() + " " + is + " " + ad + (is === "para" ? " " + tutar : ""));

    // Ölüm ekranındaki oyuncunun canı doldurulursa yeniden doğamaz
    if (h.getHp() <= 0 && is !== "para" && is !== "at") return "§c" + ad + " şu an ölü, doğmasını bekle.";
    if (is === "git") return tasi(p, h) ? "§a" + ad + " yanına gittin." : "§cÖzel boyuta ışınlanılamıyor.";
    if (is === "getir") return tasi(h, p) ? "§a" + ad + " yanına geldi." : "§cÖzel boyuta ışınlanılamıyor.";
    if (is === "iyi") { h.setHp(h.getMaxHp()); h.setHunger(20); return "§a" + ad + " iyileştirildi."; }

    if (is === "dondur")
    {
        var don = !h.isPositionLocked(), y = h.getPosition();

        if (don) h.lockPosition(y.x, y.y, y.z);
        else h.unlockPosition();

        return "§a" + ad + (don ? " donduruldu." : " çözüldü.");
    }

    if (is === "para")
    {
        if (!/^[1-9]\d{0,8}$/.test(tutar)) return "§cTutar 1 ya da daha büyük bir tam sayı olmalı.";

        st.setNumber("rp_para", st.getNumber("rp_para") + parseInt(tutar, 10));
        h.send("§a+" + tutar + " TL");

        return "§a" + ad + " için " + tutar + " TL verildi.";
    }

    if (is === "at")
    {
        if (yetkili(h)) return "§cYetkili oyuncu atılamaz.";

        c.executeCommand("kick " + ad + " Yönetici tarafından atıldın.");

        return "§7" + ad + " atıldı.";
    }

    return "§cBilinmeyen iş.";
}
```
