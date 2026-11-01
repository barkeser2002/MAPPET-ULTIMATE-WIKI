# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 25/38 · [önceki](transparentOwnerMorphNbt-24.md) · [sonraki](transparentOwnerMorphNbt-26.md)

```javascript
    ui.label("\u00a77Hedef: \u00a7f" + s.targetName)
        .rx(0.5).y(42).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox(s.question || "", 512).id("question")
        .rx(0.5).y(68).wh(250, 22).anchorX(0.5)
        .tooltip("Hedefe gidecek soruyu yaz.");

    ui.button("\u00a7dSoruyu Gonder").id("send")
        .rx(0.5).y(98).wh(120, 22).anchorX(0.5);

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(126).wh(120, 22).anchorX(0.5);

    var last = s.lastAnswer && s.lastAnswer.length > 0 ? s.lastAnswer : "Henuz cevap yok.";
    if (last.length > 54) last = last.substring(0, 54) + "...";

    ui.label("\u00a77Son cevap: \u00a7f" + last)
        .rx(0.5).y(160).w(270).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xcfcfff);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function getDataString(data, key, fallback)
{
    try
    {
        if (data && data.has && data.has(key)) return data.getString(key);
    }
    catch (e1) {}

    return fallback;
}

function questionHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        owner.closeUI();
        return;
    }

    if (last === "send")
    {
        var data = ctx.getData();
        var question = getDataString(data, "question", "");
        sendQuestion(c, owner, question);
        owner.closeUI();
    }
}

function bondFx(c, target)
{
    if (!target) return;

    try
    {
```
