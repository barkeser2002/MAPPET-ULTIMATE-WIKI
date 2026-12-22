# amasyalimentalhistory.js — mhBagTick() (satır 1028)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](mhBagTick-2.md)

```javascript
function mhBagTick(c)
{
    try
    {
        var op0 = c.getSubject();

        if (op0 === null || op0 === undefined) return;

        var op = c.getServer().getPlayer(String(op0.getName()));

        if (op === null || op === undefined) return;

        var st = PS(op);
        var ad = metin(st.getString("mh_hedef"));

        if (ad === "") return;

        var h = c.getServer().getPlayer(ad);

        if (h === null || h === undefined) { kes(c, op, "Denek bağlantıyı kaybetti (çıkış yaptı)."); return; }
        if (Number(h.getHp()) <= 0) { kes(c, op, "Denek hayatını kaybetti, bağlantı koptu."); return; }
        if (Number(h.getDimension()) !== Number(op.getDimension()) || mesafe(op, h) > AYAR.bagMenzil) { kes(c, op, "Denek menzil dışına çıktı, bağlantı koptu."); return; }
        if (simdi() - Number(st.getNumber("mh_bas")) > AYAR.maxBagSn * 1000) { kes(c, op, "Maksimum bağlantı süresi doldu."); return; }

        st.setNumber("mh_son", simdi());
        PS(h).setNumber("mh_bagli_bitis", simdi() + 4000);

        var tamam = Number(st.getNumber("mh_tamam")) === 1;
        var sev = etkinSeviye(c, ad, opCap(op));

        denekEfektleri(h, !tamam);

        if (!tamam && opCap(op) >= 3) efektVer(h, "blindness", 60, 0);

        var hp = h.getPosition();

        try
        {
            var op2 = op.getPosition();
            var w = c.getWorld();

            for (var i = 1; i <= 6; i++)
            {
                var f = i / 7;
```
