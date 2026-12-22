# teknolojiamasyali.js — hackStep() (satır 466)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hackStep-2.md)

```javascript
function hackStep(c, owner, st, me)
{
    var h = st.hack;
    var f = h.item;

    h.t++;

    var target = f.kind === "device" ? { x: f.x + 0.5, y: f.y + 0.5, z: f.z + 0.5 } : null;

    if (f.kind === "robot")
    {
        if (f.e.getHp() <= 0) { st.hack = null; st.note = "Hedef robot artık yok."; return; }

        var rp = f.e.getPosition();

        target = { x: rp.x, y: rp.y + 1.0, z: rp.z };
    }

    var eye = eyePos(me);

    if (h.t % 2 === 0)
    {
        beam(me, { x: eye.x, y: eye.y - 0.3, z: eye.z }, target, h.t, C_CYAN);

        // hedef etrafında dönen veri halkaları
        var a = h.t * 0.3;

        pc(me, target.x + Math.cos(a) * 0.8, target.y + (h.t % 10) * 0.08, target.z + Math.sin(a) * 0.8, C_MAG);
        pc(me, target.x - Math.cos(a) * 0.8, target.y + (h.t % 10) * 0.08, target.z - Math.sin(a) * 0.8, C_CYAN);
    }

    if (h.t % 8 === 0) ps(me, "block.note.bit", target.x, target.y, target.z, 0.5, 0.6 + h.t / h.dur * 1.4);

    if (h.t < h.dur) return;

    // tamamlandı
    st.hack = null;

    if (f.kind === "device")
    {
        var w = me.getWorld();
        var key = devKey(normId(w.getBlock(f.x, f.y, f.z).getBlockId()));

        if (key === null) { st.note = "Erişim başarısız: cihaz artık yok."; return; }

        var node = { id: ++nid, name: (DEVICE_NAMES[key] || key) + " #" + nid, key: key, x: f.x, y: f.y, z: f.z, dim: me.getDimension(), state: false, pcell: null, task: null };

        st.nodes.push(node);
        st.note = "ERİŞİM SAĞLANDI: " + node.name + " ağa eklendi.";
    }
    else
    {
        var e = f.e;
```
