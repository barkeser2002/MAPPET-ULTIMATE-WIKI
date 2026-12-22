# amasyalimentalhistory.js — navCiz() (satır 1369)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function navCiz(B)
{
    var y = 34;
    var bagli = bagliMi(B.p);
    var tamam = Number(PS(B.p).getNumber("mh_tamam")) === 1;

    for (var i = 0; i < NAV.length; i++)
    {
        var aktif = B.tab === NAV[i][0];

        if (aktif)
        {
            B.g.rect(4, y, SB - 8, 18, argb(C_SECILI, 255));
            B.g.rect(4, y, 2, 18, argb(C_MOR, 255));
        }

        var ad = NAV[i][1];

        if (NAV[i][0] === "film" && tamam) ad += " ●";

        var b = dugme(B, ad, "nav_" + NAV[i][0], 8, y, SB - 14, 18);

        b.noBackground();
        b.color(aktif ? C_MOR : C_YAZI);

        y += 20;
    }

    // alt köşe: makine durumu
    var st = PS(B.p);

    B.g.rect(4, H - 74, SB - 8, 46, argb(C_KART, 255));
    yazi(B, (bagli ? "§aBAĞLI" : "§7boşta") + " §8• §dSev " + makineSeviyesi(B.c) + "\n§8Denek: §f" + kisalt(metin(st.getString("mh_hedef")) || "-", 9) + "\n§8Derinlik: §f" + kisalt(metin(st.getString("mh_derin_ad")) || AYAR.derinlikler[derinSecimi(B.p)][0], 9), 10, H - 72, SB - 16, 42);
}
```
