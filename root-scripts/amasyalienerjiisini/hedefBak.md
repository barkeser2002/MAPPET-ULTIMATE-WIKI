# amasyalienerjiisini.js — hedefBak() (satır 249)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HEDEF \u0130\u015eARETLEME
// ---------------------------------------------------------------------
// bak\u0131lan hedefi bulur: { ok, x, y, z, e, n, k, err }
function hedefBak(p, menzil)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { ok: false, err: "Hedef al\u0131namad\u0131." }; }

    if (r.isEntity())
    {
        var e = r.getEntity();

        if (e !== null && e !== undefined && !e.isSame(p))
        {
            var pos = e.getPosition();
            var h = 1;

            try { h = Number(e.getHeight()); } catch (e2) { }

            return { ok: true, x: pos.x, y: pos.y + h * 0.5, z: pos.z, e: String(e.getUniqueId()), n: String(e.getName()), k: "e" };
        }
    }

    if (r.isBlock())
    {
        var hp = r.getHitPosition();
        var id = "Blok";

        try
        {
            var bp = r.getBlock();

            id = String(p.getWorld().getBlock(Math.floor(bp.x), Math.floor(bp.y), Math.floor(bp.z)).getBlockId()).replace("minecraft:", "");
        }
        catch (e3) { }

        return { ok: true, x: hp.x, y: hp.y, z: hp.z, e: "", n: id, k: "b" };
    }

    return { ok: false, err: "Menzil i\u00e7inde (" + menzil + " blok) hedef yok." };
}
```
