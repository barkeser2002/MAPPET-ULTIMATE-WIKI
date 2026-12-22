# amasyalimentalhistory.js — ekranDefter() (satır 1974)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranDefter.md)

```javascript
    kart(B, 164, 108, 298, 136, "YENİ ANI", C_CYAN);
    etiket(B, "Kaç yıl önce", 174, 124, 80, C_SOLUK);
    etiket(B, "Başlık", 244, 124, 200, C_SOLUK);
    kutu(B, "f_ayil", 174, 135, 60, 4);
    kutu(B, "f_abas", 244, 135, 210, 40);
    etiket(B, "Anıyı anlat", 174, 156, 200, C_SOLUK);
    alan(B, "f_ayazi", 174, 167, 280, 44);

    var gz = Number(PS(p).getNumber("mh_agiz")) || 1;

    dugme(B, "Gizlilik: " + GIZLILIK[gz], "a_agiz", 174, 216, 120, 16, gz === 1 ? C_DUGME : (gz === 2 ? C_TURUNCU : C_KIRMIZI), "Makine seviyesi bunu okuyabiliyorsa anı ortaya çıkar");
    dugme(B, "Anıyı Ekle", "a_ani_ekle", 300, 216, 154, 16, C_YESIL);
    etiket(B, "§8" + l.length + "/" + AYAR.maxAni + " anı • Gizli anılar ancak güçlü makinelerle okunur.", 8, 232, 154, C_YAZI);
}
```
