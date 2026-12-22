# amasyalimentalhistory.js — mhSinema() (satır 2673)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](mhSinema-2.md)

```javascript
function mhSinema(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);

        if (Number(st.getNumber("mh_sin")) !== 1) return;

        var sn = filmSnapshot(c, p);
        var i = Number(st.getNumber("mh_sin_i"));
        var dur = p.isSneaking();

        if (sn === null || i >= sn.kareler.length || dur)
        {
            st.setNumber("mh_sin", 0);
            st.setNumber("mh_idx", Math.max(0, Math.min(i, sn !== null ? sn.kareler.length - 1 : 0)));
            st.setString("mh_msg", dur ? "§7Sinema durduruldu." : "§7Sinema bitti.");
            arayuzAc(c);

            return;
        }

        var s = sn.kareler[i];
        var kk = KAT[s.k] || KAT.rp;
        var kod = KATKOD[s.k] || "§f";
        var satir = kod + kk.ad + " §8| §7" + (s.zaman !== "" ? s.zaman : "");
        var yazi2 = kisalt(s.baslik !== s.yazi ? s.baslik + ": " + s.yazi : s.yazi, 110);

        try { p.sendTitle(kod + "§l" + kk.ad); p.sendSubtitle("§f" + kisalt(yazi2, 70)); p.sendActionBar("§8(" + (i + 1) + "/" + sn.kareler.length + ") §7eğilirsen durur"); } catch (e1) {}

        try { c.getWorld().playSound("minecraft:block.note.harp", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 0.6 + (i % 5) * 0.12); } catch (e2) {}

        if (Number(st.getNumber("mh_yansit")) === 1)
        {
            var ps = oyuncular(c);
```
