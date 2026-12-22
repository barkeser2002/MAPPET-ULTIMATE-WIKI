# athenarpmerkezi2.js — adminStats() (satır 1794)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function adminStats(col, all)
{
    var s = ticketStats(all);
    var i;
    var cards = col.row(6);

    cards.getCurrent().h(40);
    statCard(cards, s.total, "Toplam talep", TH.info);
    statCard(cards, s.byStatus.open + s.byStatus.prog + s.byStatus.wait, "Aktif", TH.warn);
    statCard(cards, s.byStatus.done, "\u00c7\u00f6z\u00fclen", TH.ok);
    statCard(cards, s.rateN > 0 ? (Math.round(s.rateAvg * 10) / 10) : "-", "Memnuniyet", TH.gold);

    var line = "T\u00fcrler: ";

    for (i = 0; i < TYPE_KEYS.length; i++) line += TYPES[TYPE_KEYS[i]].short + " " + s.byType[TYPE_KEYS[i]] + (i < TYPE_KEYS.length - 1 ? " \u2022 " : "");

    col.label(line).h(12).color(TH.text);
    col.label("Ortalama \u00e7\u00f6z\u00fcm s\u00fcresi: " + (s.avgHours > 0 ? (Math.round(s.avgHours * 10) / 10) + " saat" : "-")).h(12).color(TH.text);

    col.label("Personel performans\u0131 (\u00e7\u00f6z\u00fclen talep)").h(14).color(TH.gold);

    var list = [];

    for (var k in s.staff) list.push({ n: k, d: s.staff[k].done, r: s.staff[k].rn > 0 ? s.staff[k].rs / s.staff[k].rn : 0, rn: s.staff[k].rn });

    list.sort(function (a, b) { return b.d - a.d; });

    if (list.length === 0) emptyNote(col, "Hen\u00fcz \u00e7\u00f6z\u00fclm\u00fc\u015f talep yok.");

    for (i = 0; i < Math.min(8, list.length); i++)
    {
        col.label((i + 1) + ". " + safe(list[i].n) + "   " + list[i].d + " \u00e7\u00f6z\u00fcm" + (list[i].rn > 0 ? "   \u2022   puan " + (Math.round(list[i].r * 10) / 10) : "")).h(12).color(i === 0 ? TH.gold : TH.text);
    }
}
```
