# athenarpmerkezi2.js — homeView() (satır 1256)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](homeView-2.md)

```javascript
// ---------------------------------------------------------------- ana sayfa
function homeView(col, st, v, all, name, unread)
{
    var tags = roleTags(st, name);
    var mine = queryTickets(all, { by: name, fq: "all" });
    var act = 0, wait = 0, done = 0;
    var i;

    for (i = 0; i < mine.length; i++)
    {
        if (activeSt(mine[i].st)) act++;
        if (mine[i].st === "wait") wait++;
        if (mine[i].st === "done") done++;
    }

    col.label("Ho\u015f geldin, " + name + "!").h(16).color(TH.gold);

    var tr = col.row(4);

    tr.getCurrent().h(14);

    if (tags.length === 0) chip(tr, "Oyuncu", TH.dim, 80);

    for (i = 0; i < tags.length; i++) chip(tr, ROLE_INFO[tags[i]].name, ROLE_INFO[tags[i]].color, Math.min(96, Math.floor(340 / tags.length)));

    var cards = col.row(6);

    cards.getCurrent().h(40);
    statCard(cards, act, "Aktif talep", TH.info);
    statCard(cards, wait, "Yan\u0131t bekleyen", wait > 0 ? TH.warn : TH.dim);
    statCard(cards, unread, "Yeni bildirim", unread > 0 ? TH.gold : TH.dim);
    statCard(cards, done, "\u00c7\u00f6z\u00fclen", TH.ok);

    if (wait > 0)
    {
        col.text("Baz\u0131 taleplerin senden bilgi bekliyor. Taleplerim sekmesinden yan\u0131tlayabilirsin.").h(20).color(TH.warn, false);
    }

    // personel panosu
    var sum = deptSummary(all, st, name);

    if (sum.length > 0)
    {
        col.label("Personel Panosu").h(14).color(TH.gold);

        for (i = 0; i < sum.length; i++)
        {
            var s = sum[i];
            var ty = TYPES[s.ty];
            var row = col.row(5);
```
