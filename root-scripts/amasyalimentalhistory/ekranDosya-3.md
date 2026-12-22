# amasyalimentalhistory.js — ekranDosya() (satır 1669)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranDosya-2.md)

```javascript
    for (var d = dn.length - 1; d >= 0 && d >= dn.length - 3; d--) tm += "§8" + tarih(dn[d].t) + " §f" + kisalt(dn[d].op, 9) + "§7>§f" + kisalt(dn[d].h, 9) + "\n";

    kart(B, CX + 182, 168, 180, 76, "MAKİNE KAYITLARI", C_TURUNCU);
    yazi(B, tm === "" ? "§8Kayıt yok." : tm, CX + 190, 182, 168, 58);
}
```
