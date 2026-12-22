# zamankontrol.js — kareYaz() (satır 460)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function kareYaz(e, simdiMs)
{
    var D = depo();
    var uuid = String(e.getUniqueId());
    var dm = D.get("d"), mm = D.get("m"), hm = D.get("h");
    var arr = dm.get(uuid);

    if (arr === null || arr === undefined)
    {
        var DA = Java.type("double[]");
        var SA = Java.type("java.lang.String[]");

        arr = new DA(MAKS_KAYIT * KARE);
        dm.put(uuid, arr);
        mm.put(uuid, new SA(MAKS_KAYIT));
        hm.put(uuid, new DA(4));
    }

    var mor = mm.get(uuid);
    var meta = hm.get(uuid);

    meta[2] = simdiMs;

    if (D.get("geri").containsKey(uuid)) return;         // geri sarılırken kayıt yok

    var head = meta[0] | 0;
    var count = meta[1] | 0;
    var no = meta[3] | 0;
    var pos = e.getPosition();
    var i = head * KARE;

    arr[i + F_X] = pos.x;
    arr[i + F_Y] = pos.y;
    arr[i + F_Z] = pos.z;
    arr[i + F_PITCH] = e.getPitch();
    arr[i + F_YAW] = e.getYaw();
    arr[i + F_YAWHEAD] = e.getYawHead();
    arr[i + F_HP] = e.getHp();
    arr[i + F_DIM] = e.getDimension();
    arr[i + F_T] = simdiMs;

    var m = count > 0 ? mor[(head - 1 + MAKS_KAYIT) % MAKS_KAYIT] : null;

    if (count === 0 || no % MORPH_KONTROL_ARALIGI === 0)
    {
        var ms = morphMetni(e);

        if (ms !== null) m = ms;
    }

    mor[head] = m;
    meta[0] = (head + 1) % MAKS_KAYIT;
    meta[1] = Math.min(MAKS_KAYIT, count + 1);
    meta[3] = no + 1;
}
```
