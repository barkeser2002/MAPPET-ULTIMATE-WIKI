# m3rhaba.js — main() (satır 570)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(p.getName()) !== CONFIG.sahip) return;

    try {
        c.cancel();
    } catch (e) {}

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) === 1) return;

    var base = morphMetni(p);

    var saldiran = null;

    try {
        saldiran = c.getObject();
    } catch (e) {}

    // Saldırganın yönüne göre dodge tarafını hesapla
    var hareket = dodgeYonu(p, saldiran);
    var yon = hareket.yon;

    var pos = p.getPosition();
    var w = c.getWorld();

    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);

    var loop = st.getNumber(K_LOOP);

    c.setValue("wesker_base", base === null ? "" : base);
    c.setValue("wesker_loop", loop);
    c.setValue("wesker_frame", 0);
    c.setValue("wesker_yon", yon);

    c.setValue("wesker_dx", hareket.x);
    c.setValue("wesker_dz", hareket.z);

    ses(w, pos.x, pos.y, pos.z);

    try {
        p.addMotion(
            hareket.x * CONFIG.dodgeGucu,
            0.035,
            hareket.z * CONFIG.dodgeGucu
        );
    } catch (e) {}

    dodgeFrame(c);
}
```
