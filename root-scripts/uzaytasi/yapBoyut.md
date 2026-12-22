# uzaytasi.js — yapBoyut() (satır 693)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapBoyut(c, p, hedefDim)
{
    hedefDim = Number(hedefDim);

    var mevcut = Number(p.getDimension());

    if (mevcut === hedefDim) return { ok: false, mesaj: "Zaten " + dimAdi(hedefDim) + " boyutundasın." };

    var pos = p.getPosition();
    var x = pos.x, z = pos.z, y = pos.y;

    if (mevcut === 0 && hedefDim === -1) { x = pos.x / 8; z = pos.z / 8; }
    else if (mevcut === -1 && hedefDim === 0) { x = pos.x * 8; z = pos.z * 8; }
    else if (hedefDim === 1) { x = 0; z = 0; y = 70; }

    var w = p.getWorld();

    gecmisEkle(p);
    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1.3);
    sesCal(w, p, "minecraft:block.portal.travel", pos.x, pos.y, pos.z, 0.4, 1.4);
    p.setDimension(hedefDim);
    p.setPosition(x, Math.max(70, y), z);
    efektVer(p, "resistance", 200, 4);

    // hedef chunk yüklenince güvenli bir yer ara
    ayarMetinYaz(p, "uz_bd", JSON.stringify({ x: x, z: z, y: y, d: hedefDim }));
    c.scheduleScript("uzBoyutDuzelt", 20);

    return { ok: true, mesaj: dimAdi(hedefDim) + " boyutuna geçtin" };
}
```
