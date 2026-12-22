# ZorlaBakis.js — main() (satır 26)

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    var st = p.getStates();

    // Aciksa kapat
    if (st.getNumber(K_AKTIF) === 1)
    {
        st.setNumber(K_AKTIF, 0);
        p.send("[Bakis] Kilit kaldirildi.");
        return;
    }

    if (p.getName() === HEDEF)
    {
        p.send("[Bakis] Kendine kilitlenemezsin. Baska bir oyuncuda calistir.");
        return;
    }

    var kimlik = st.getNumber(K_KIMLIK) + 1;

    st.setNumber(K_KIMLIK, kimlik);
    st.setNumber(K_AKTIF, 1);
    p.send("[Bakis] Bakisin " + HEDEF + " oyuncusuna kilitlendi.");

    var ad = String(p.getName());
    var sayac = 0;

    function dongu(ctx)
    {
        var oyuncu = ctx.getServer().getPlayer(ad);

        if (!oyuncu) { return; }

        var s = oyuncu.getStates();

        if (s.getNumber(K_AKTIF) !== 1 || s.getNumber(K_KIMLIK) !== kimlik) { return; }

        var hedef = ctx.getServer().getPlayer(HEDEF);

        if (!hedef)
        {
            s.setNumber(K_AKTIF, 0);
            oyuncu.send("[Bakis] " + HEDEF + " cevrimdisi, kilit kaldirildi.");
            return;
        }

        var a = oyuncu.getPosition();
        var h = hedef.getPosition();

        var dx = h.x - a.x;
        var dy = (h.y + GOZ_YUKSEKLIK) - (a.y + 1.62);
        var dz = h.z - a.z;
        var yatay = Math.sqrt(dx * dx + dz * dz);

        var hedefYaw = Math.atan2(-dx, dz) * 180 / Math.PI;
        var hedefPitch = -Math.atan2(dy, yatay) * 180 / Math.PI;

        var yaw = Number(oyuncu.getYaw());
        var pitch = Number(oyuncu.getPitch());
```
