# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](ticketAct-2.md)

```javascript
// ---------------------------------------------------------------- talep islemleri
// act: reply | note | claim | assign | wait | done | rej | prio | cancel | reopen | rate
function ticketAct(c, p, id, act, arg)
{
    var st = states(c);
    var name = String(p.getName());
    var t = getTicket(st, id);

    if (!t) return fail("Talep bulunamad\u0131.");
    if (!canView(st, name, t)) return fail("Bu talebe eri\u015fimin yok.");

    arg = arg || {};

    var handler = canHandle(st, name, t);
    var creator = isCreator(name, t);
    var closed = isClosedT(t);
    var text = clean(arg.text, 400);
    var role = roleLabel(st, name, t);
    var title = clip(ticketTitle(t), 36);
    var ref = "#" + t.id + " ";
    var msg = "";

    if (act === "reply")
    {
        if (text.length < 2) return fail("Yan\u0131t \u00e7ok k\u0131sa.");
        if (closed) return fail("Talep kapal\u0131. Yan\u0131t yazmak i\u00e7in \u00f6nce yeniden a\u00e7.");

        if (handler)
        {
            addMsg(t, name, "pub", text, role);

            if (!t.fr) t.fr = nowMs();

            if (!t.as) t.as = name;

            if (t.st === "open") t.st = "prog";

            notify(c, t.by, ref + role + " yan\u0131tlad\u0131: " + clip(text, 60), t.id);
        }
        else if (creator)
        {
            addMsg(t, name, "pub", text, "Oyuncu");

            if (t.st === "wait") t.st = t.as ? "prog" : "open";
```
