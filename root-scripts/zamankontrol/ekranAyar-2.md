# zamankontrol.js — ekranAyar() (satır 1776)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranAyar.md)

```javascript
    anahtar(B, "İşlemden sonra paneli kapat: " + acKapat(kapat, "EVET", "HAYIR"), "a_t_kapat", kapat, 1, 0);
    anahtar(B, "Geri sarma birimi: " + (g.mod === 0 ? "Saniye" : "Blok"), "a_t_birim", false, 1, 1, "Tıkla: saniye / blok arasında geçiş");
    anahtar(B, "Geri sarınca can geri gelsin: " + acKapat(g.hp, "AÇIK", "KAPALI"), "a_t_hp", g.hp, 1, 2, "Açıkken hasar da geri alınır");
    anahtar(B, "İleri atılırken çarpışma: " + acKapat(o.carp, "AÇIK", "KAPALI"), "a_t_carp", o.carp, 1, 3, "Açıkken duvarlara girmez, 1 blok basamak çıkar");

    // --- etkilenmeyenler ---
    var ist = istisnaOku(B.c);

    etiket(B, "Etkilenmeyenler: " + (ist.length === 0 ? "§8kimse yok" : "§f" + kisalt(ist.join(", "), 58)), 10, 166, 440, C_SOLUK);
    kutu(B, "f_istisna", 10, 182, 150, 32);
    dugme(B, "Ekle", "a_k_ekle", 166, 182, 82, 16, 0x1f8c5e, "Yazdığın isim zaman etkilerinden korunur");
    dugme(B, "Kaldır", "a_k_kaldir", 254, 182, 82, 16, C_DUGME, "Yazdığın ismi listeden çıkarır");
    dugme(B, "Temizle", "a_k_temizle", 342, 182, 108, 16, C_DUGME, "Listeyi tamamen boşaltır");

    // --- acil durum ---
    dugme(B, "ACİL SIFIRLA  (durdurma, hız, kilitler, işler - her şeyi çözer)", "a_acil", 10, 206, 440, 22, 0xa8323a, "Bir şey takılırsa buna bas");
}
```
