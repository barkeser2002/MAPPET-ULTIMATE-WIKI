# uzaytasi.js — portalAktif() (satır 1928)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalAktif(B)
{
    var p = B.p;
    var l = portalListesi(String(p.getName()));
    var vals = [];

    for (var i = 0; i < l.length; i++)
    {
        var d = l[i].d;

        vals.push("#" + l[i].id + " " + dimAdi(d[1]) + " > " + dimAdi(d[6]));
    }

    var idx = secimListe(B, "q_pakt", vals, CX, 56, 170, 188);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 176, 56, 182, 188, s !== null ? "PORTAL #" + s.id : "AKTİF PORTALLAR", C_MAVI);

    if (s === null)
    {
        yazi(B, "§7Açık portalın yok.\n§8'Oluştur' sekmesinden bir portal aç.", CX + 186, 74, 166, 40);

        return;
    }

    var d2 = s.d;
    var kalan = d2[11] > 0 ? sureYaz(d2[11] - simdi()) : "sınırsız";

    yazi(B, "§7A: §f" + dimAdi(d2[1]) + " §8" + Math.round(d2[2]) + ", " + Math.round(d2[3]) + ", " + Math.round(d2[4]) + "\n§7B: §f" + dimAdi(d2[6]) + " §8" + Math.round(d2[7]) + ", " + Math.round(d2[8]) + ", " + Math.round(d2[9]) +
        "\n§7Kalan: §e" + kalan + "\n§7Yön: §f" + (d2[13] === 1 ? "iki yönlü" : "tek yönlü") + "\n§7Erişim: §f" + (d2[14] === 0 ? "herkes" : "sadece sahip") + "\n§7Boyut: §f" + d2[12], CX + 186, 74, 166, 100);
    dugme(B, "Bu Portalı Kapat", "a_pk_kapat", CX + 186, 184, 166, 18, 0x7a2a30);
    dugme(B, "Hepsini Kapat", "a_pk_hepsi", CX + 186, 208, 166, 18, 0xa8323a);
}
```
