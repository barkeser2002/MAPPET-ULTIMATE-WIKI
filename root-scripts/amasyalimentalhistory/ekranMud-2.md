# amasyalimentalhistory.js — ekranMud() (satır 1823)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranMud.md)

```javascript
    dugme(B, s !== null && s.bast ? "Geri Getir" : "Bastır", "a_m_bast", CX + 156, 110, 100, 16, erisim ? C_TURUNCU : C_DUGME, "Bastırılan anıyı denek hatırlayamaz; makine yine okur");

    var onay = Number(st.getNumber("mh_onay2")) > simdi();

    dugme(B, onay ? "Emin misin?" : "Kalıcı Sil", "a_m_sil", CX + 262, 110, 100, 16, onay ? C_KIRMIZI : 0x5a2a2a, "Anıyı tamamen yok eder (2 adım)");

    kart(B, CX + 156, 132, 206, 112, "ANI YERLEŞTİR", C_CYAN);
    etiket(B, "Yıl", CX + 164, 148, 40, C_SOLUK);
    etiket(B, "Başlık", CX + 206, 148, 150, C_SOLUK);
    kutu(B, "f_myil", CX + 164, 158, 36, 4);
    kutu(B, "f_mbas", CX + 204, 158, 152, 40);
    alan(B, "f_myazi", CX + 164, 178, 192, 36);

    var gz = Number(st.getNumber("mh_mgiz")) || 1;

    dugme(B, "Gizlilik: " + GIZLILIK[gz], "a_mgiz", CX + 164, 220, 100, 16, gz === 1 ? C_DUGME : (gz === 2 ? C_TURUNCU : C_KIRMIZI));
    dugme(B, "Yerleştir", "a_m_ekle", CX + 268, 220, 88, 16, C_YESIL, "Deneğin defterine sahte bir anı ekler (işaretlenir)");
}
```
