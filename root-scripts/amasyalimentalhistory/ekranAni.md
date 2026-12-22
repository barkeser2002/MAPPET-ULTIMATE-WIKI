# amasyalimentalhistory.js — ekranAni() (satır 1784)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAni(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "ANILAR", C_SOLUK);
        yazi(B, "§7Anılar, tarama tamamlanınca okunabilir.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sev = etkinSeviye(c, ad, opCap(B.p));
    var l = aniListesi(B, ad, sev);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].gizli > sev ? "██████" : l[i].baslik));

    var idx = secimListe(B, "q_ani", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 206, 208, s !== null ? (s.gizli > sev ? "ŞİFRELİ ANI" : "ANI") : "ANILAR", s !== null && s.gizli > sev ? C_SOLUK : C_MOR);

    if (s === null) { yazi(B, "§7Bu deneğin yazılı bir anısı yok.", CX + 166, 54, 190, 30); return; }

    if (s.gizli > sev)
    {
        yazi(B, "§8██████████\n\n§7Bu anı Zihin Kalkanı tarafından korunuyor.\n§7Gizlilik: §d" + GIZLILIK[s.gizli] + "\n§7Makinenin okuyabildiği: §f" + GIZLILIK[sev] + "\n\n§8Daha güçlü bir makine gerekir.", CX + 166, 54, 190, 120);
    }
    else
    {
        yazi(B, "§6" + (s.bast ? "(Bastırılmış) " : "") + (s.sahte ? "(Yerleştirilmiş) " : "") + s.baslik + "\n§8" + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + " • " + GIZLILIK[s.gizli] + "\n\n§f" + s.yazi, CX + 166, 54, 190, 180);
    }
}
```
