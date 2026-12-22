# amasyalimentalhistory.js — ekranMud() (satır 1823)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranMud-2.md)

```javascript
// =====================================================================
//   EKRAN: HAFIZA MÜDAHALESİ
// =====================================================================
function ekranMud(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "HAFIZA MÜDAHALESİ", C_SOLUK);
        yazi(B, "§7Müdahale için önce bir denek bağlayıp taramayı tamamla.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sev = etkinSeviye(c, ad, opCap(B.p));
    var l = aniListesi(B, ad, sev);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].gizli > sev ? "██████" : l[i].baslik));

    var idx = secimListe(B, "q_mud", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 206, 70, "SEÇİLİ ANI", C_MOR);

    if (s === null)
    {
        yazi(B, "§7Deneğin anısı yok. Aşağıdan yeni bir anı yerleştirebilirsin.", CX + 164, 52, 192, 50);
    }
    else if (s.gizli > sev)
    {
        yazi(B, "§8██████████\n§7Bu anıya erişemiyorsun (gizlilik: " + GIZLILIK[s.gizli] + "). Daha derin tarama / güçlü makine gerekir.", CX + 164, 52, 192, 50);
    }
    else
    {
        yazi(B, "§6" + kisalt(s.baslik, 28) + (s.bast ? " §c(bastırılmış)" : "") + (s.sahte ? " §e(yerleştirilmiş)" : "") + "\n§8" + GIZLILIK[s.gizli] + " • " + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + "\n§f" + kisalt(s.yazi, 90), CX + 164, 52, 192, 52);
    }

    var erisim = s !== null && s.gizli <= sev;
```
