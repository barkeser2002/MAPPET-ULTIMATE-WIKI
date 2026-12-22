# KafaEyByPolat.js — egdir() (satır 42)

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun kafasını verilen pitch'e getirir (yatay yön aynı kalır).
// Hangisi çalışırsa diye birkaç yöntem birlikte uygulanır.
function egdir(c, player, yaw, pitch)
{
    var st = player.getStates();
    var p = { x: Number(st.getNumber(K_PX)), y: Number(st.getNumber(K_PY)), z: Number(st.getNumber(K_PZ)) };
    var d = [];

    // Kayıtlı konum yoksa o anki konumu kullan
    if (isNaN(p.x) || (p.x === 0 && p.y === 0 && p.z === 0)) p = player.getPosition();

    // 1) /tp ile aynı konuma, yeni pitch ile (istemciye de gider)
    try
    {
        var sonuc = c.executeCommand("tp " + player.getName() + " " + p.x.toFixed(3) + " " + p.y.toFixed(3) + " " + p.z.toFixed(3) + " " + yaw.toFixed(2) + " " + pitch.toFixed(2));

        d.push("tp:" + (sonuc >= 1 ? "ok" : "calismadi(" + sonuc + ")"));
    }
    catch (e1) { d.push("tp:HATA"); }

    // 1b) Konum kilidi: oyuncu yerinden kıpırdayamasın
    try
    {
        player.lockPosition(p.x, p.y, p.z);
        d.push("konum:ok");
    }
    catch (e0) { d.push("konum:HATA"); }

    try { player.setMotion(0, 0, 0); } catch (e00) {}

    // 2) Mappet dönüş kilidi: oyuncu kafasını oynatamasın
    try
    {
        player.lockRotation(yaw, pitch, yaw);
        d.push("kilit:ok");
    }
    catch (e2) { d.push("kilit:HATA"); }

    // 3) Sunucu tarafı dönüş (yedek)
    try
    {
        player.setRotations(pitch, yaw, yaw);
        d.push("rot:ok");
    }
    catch (e3) { d.push("rot:HATA"); }

    DURUM = d.join(" ") + " | pitch " + pitch.toFixed(0);
}
```
