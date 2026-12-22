# uzaytasi.js — ekranKonum() (satır 1965)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN: KONUMLAR
// =====================================================================
function ekranKonum(B)
{
    var p = B.p;
    var l = konumlar(p);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + l[i].ad);

    var idx = secimListe(B, "q_konum", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 202, 70, s !== null ? "KONUM: " + s.ad.toUpperCase() : "KONUM DEFTERİ", C_MAVI);

    if (s !== null)
    {
        yazi(B, "§7X §f" + sayi(s.x, 0) + " §7Y §f" + sayi(s.y, 0) + " §7Z §f" + sayi(s.z, 0) + "\n§7Boyut: §f" + dimAdi(s.d), CX + 166, 52, 186, 30);
        dugme(B, "Işınlan (" + YETENEKLER.konum.maliyet + ")", "a_k_git", CX + 164, 84, 92, 16, 0x1a5fb5);
        dugme(B, "Sil", "a_k_sil", CX + 260, 84, 92, 16, 0x7a2a30);
    }
    else
    {
        yazi(B, "§7Kayıtlı konum yok.\n§8Aşağıdan bulunduğun yeri kaydet.", CX + 166, 52, 186, 40);
    }

    kart(B, CX + 156, 110, 202, 62, "BURAYI KAYDET", C_MOR);
    etiket(B, "Konum adı", CX + 166, 124, 100, C_SOLUK);
    kutu(B, "f_kad", CX + 164, 136, 120, 20);
    dugme(B, "Kaydet", "a_k_kaydet", CX + 288, 136, 64, 16, 0x1f8c5e);

    var g = jOku(p, "uz_gecmis", []);
    var gm = g.length === 0 ? "§8Geçmiş boş." : "";

    for (var j = g.length - 1; j >= 0 && j >= g.length - 3; j--) gm += "§7" + dimAdi(g[j].d) + " §8" + Math.round(g[j].x) + ", " + Math.round(g[j].y) + ", " + Math.round(g[j].z) + "\n";

    kart(B, CX + 156, 176, 202, 68, "SON KONUMLAR", C_ALTIN);
    yazi(B, gm, CX + 166, 190, 120, 40);
    dugme(B, "Geri Dön (" + YETENEKLER.geri.maliyet + ")", "a_geri", CX + 270, 196, 82, 20, 0x1a5fb5);
}
```
