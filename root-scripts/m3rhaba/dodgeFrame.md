# m3rhaba.js — dodgeFrame() (satır 625)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function dodgeFrame(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var loop = Number(c.getValue("wesker_loop"));

    if (st.getNumber(K_AKTIF) !== 1) return;
    if (st.getNumber(K_LOOP) !== loop) return;

    var frame = Number(c.getValue("wesker_frame"));
    var base = String(c.getValue("wesker_base"));
    var yon = Number(c.getValue("wesker_yon"));

    if (isNaN(frame)) frame = 0;

    if (frame >= CONFIG.animasyonTick) {
        if (base !== "" && base !== "null" && base !== "undefined") {
            morphUygula(p, base);
        }

        st.setNumber(K_AKTIF, 0);
        return;
    }

    if (base !== "" && base !== "null" && base !== "undefined") {
        try {
            var baz = tabanHazirla(base);
            var P = dodgePozu(frame, yon);
            var nbt = nbtUret(baz, P);

            morphUygula(p, nbt);
        } catch (e) {
            try {
                mappet.getLogger().error("Wesker dodge animasyon hatasi: " + e);
            } catch (err) {}
        }
    }

    if (frame === 1) {
        try {
            p.addMotion(
                Number(c.getValue("wesker_dx")) * 0.12,
                0,
                Number(c.getValue("wesker_dz")) * 0.12
            );
        } catch (e) {}
    }

    c.setValue("wesker_frame", frame + 1);
    c.scheduleScript("dodgeFrame", 1);
}
```
