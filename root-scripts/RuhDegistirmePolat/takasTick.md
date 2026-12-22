# RuhDegistirmePolat.js — takasTick() (satır 422)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](takasTick-2.md)

```javascript
// ---------------------------------------------------------------------
//  DÖNGÜ: yakalama + yaklaşma + yakınlık süresi
// ---------------------------------------------------------------------
function takasTick(c, d)
{
    try
    {
        var op = c.getServer().getPlayer(d.op);

        if (op === null || op === undefined) { serbest(c, d, "Takas iptal: işlemi başlatan oyundan çıktı."); return; }

        if (Number(op.getStates().getNumber("tk_kimlik")) !== d.kimlik) { serbest(c, d, "Takas iptal edildi."); return; }

        var a = c.getServer().getEntity(d.u1);
        var b = c.getServer().getEntity(d.u2);

        if (!oyuncuMu(a) || !oyuncuMu(b)) { serbest(c, d, "Takas iptal: oyunculardan biri çıktı."); return; }
        if (a.getHp() <= 0 || b.getHp() <= 0) { serbest(c, d, "Takas iptal: oyunculardan biri öldü."); return; }
        if (a.getDimension() !== b.getDimension()) { serbest(c, d, "Takas iptal: oyuncular farklı dünyaya geçti."); return; }

        d.tick++;

        var temasTick = AYAR.temasSn * 20;

        if (d.tick > (AYAR.zorlaSn + AYAR.temasSn + 10) * 20) { serbest(c, d, "Takas iptal: zaman aşımı."); return; }

        // Kilidi tazele (hareket edemesinler)
        if (AYAR.hareketKilidi && d.tick % 10 === 1)
        {
            efektleriYenile(a);
            efektleriYenile(b);
        }

        var pa = a.getPosition();
        var pb = b.getPosition();
        var dx = pb.x - pa.x;
        var dy = pb.y - pa.y;
        var dz = pb.z - pa.z;
        var dxz = Math.sqrt(dx * dx + dz * dz);
```
