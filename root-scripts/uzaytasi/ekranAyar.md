# uzaytasi.js — ekranAyar() (satır 2007)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAyar-2.md)

```javascript
// =====================================================================
//   EKRAN: AYARLAR
// =====================================================================
function ekranAyar(B)
{
    var p = B.p;
    var sinirsiz = sinirsizMi(p);
    var kapat = ayarSayi(p, "uz_kapat", 1) === 1;
    var ses = ayarSayi(p, "uz_ses_kapali", 0) !== 1;
    var stil = efektStili(p);

    kart(B, CX, 36, 176, 116, "GENEL", C_MAVI);
    dugme(B, "Sınırsız enerji: " + (sinirsiz ? "AÇIK" : "KAPALI"), "a_t_sinirsiz", CX + 8, 52, 160, 16, sinirsiz ? 0x1f8c5e : C_DUGME);
    dugme(B, "İşlemden sonra kapat: " + (kapat ? "EVET" : "HAYIR"), "a_t_kapat", CX + 8, 72, 160, 16, kapat ? 0x1f8c5e : C_DUGME);
    dugme(B, "Efekt: " + stil.ad, "a_t_efekt", CX + 8, 92, 160, 16, C_MOR, "Portal / ışınlanma parçacık stili");
    dugme(B, "Ses: " + (ses ? "AÇIK" : "KAPALI"), "a_t_ses", CX + 8, 112, 160, 16, ses ? 0x1f8c5e : C_DUGME);
    yazi(B, "§8Yetkili: §7" + (AYAR.yetkililer.length > 0 ? AYAR.yetkililer.join(", ") : "herkes"), CX + 10, 134, 160, 14);

    kart(B, CX + 182, 36, 176, 116, "KORUNAN KİŞİLER", C_ALTIN);
    yazi(B, "§7Çek, yer değiştir, kuyu ve kafes bunlara etki etmez.", CX + 190, 50, 160, 24);
    kutu(B, "f_istisna", CX + 190, 78, 160, 120, istisnaOku(B.c).join(", "));
    dugme(B, "Listeyi Kaydet", "a_t_istisna", CX + 190, 100, 160, 16, 0x1f8c5e);
    yazi(B, "§8İsimleri virgülle ayır: Ali, Veli", CX + 190, 122, 160, 24);

    kart(B, CX, 158, CW, 86, "GÜVENLİK & BAKIM", C_KIRMIZI);
    dugme(B, "ACİL: Tüm Portal / Kuyu / Kafesleri Kapat", "a_acil", CX + 8, 176, 342, 20, 0xa8323a, "Sunucudaki herkesin açık etkilerini kapatır");

    var onay = ayarSayi(p, "uz_onay", 0) > simdi();
```
