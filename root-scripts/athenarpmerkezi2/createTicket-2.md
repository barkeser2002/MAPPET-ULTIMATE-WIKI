# athenarpmerkezi2.js — createTicket() (satır 563)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](createTicket.md)

```javascript
    if (type === "report" && lower(f.hedef) === lower(name)) return fail("Kendini \u015fikayet edemezsin.");

    var t = {
        id: nextTid(st), ty: type, st: "open", pr: autoPrio(type, f), by: name,
        c: nowMs(), u: nowMs(), as: "", f: f, m: [], ro: 0, fr: 0, dn: 0, dby: "", rate: 0
    };

    addMsg(t, "Sistem", "sys", "Talep olu\u015fturuldu.");
    putTicket(st, t);
    st.setNumber("athena.cd." + lower(name), nowMs());
    audit(st, name, "Talep #" + t.id + " olu\u015fturdu (" + ty.short + ")");
    alertDept(c, ty.dept, "Yeni " + ty.short + " talebi #" + t.id + ": " + clip(ticketTitle(t), 40) + " (" + name + ")");

    return okay("Talebin olu\u015fturuldu: #" + t.id, { id: t.id });
}
```
