# test.js — varsayilanHaberler() (satır 901)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HABERLER
// =====================================================================
function varsayilanHaberler() {
    var t = tarihStr();
    var n = nowMs();
    return [
        { id: "n_baslangic_1", kategori: "Sehir", baslik: "Belediye Duyurusu", detay: "Yeni RP bolgesi ve belediye binasi hizmete girdi. Vatandaslar kayit islemleri icin belediyeye basvurabilir.", saat: "12:00", tarih: t, ts: n - 3600000 },
        { id: "n_baslangic_2", kategori: "Guvenlik", baslik: "Asayis Raporu", detay: "Merkez caddede devriye siklastirildi. Supheli arac ihbari uzerine guvenlik ekipleri bolgede.", saat: "14:30", tarih: t, ts: n - 7200000 },
        { id: "n_baslangic_3", kategori: "Ekonomi", baslik: "Piyasa Bulteni", detay: "Esnaf kayitlari acildi. Banka subesi yarin 10:00'da hizmete giriyor. Ticaret odasi yeni uyeler bekliyor.", saat: "18:15", tarih: t, ts: n - 10800000 },
        { id: "n_baslangic_4", kategori: "Etkinlik", baslik: "Sehir Bulusmasi", detay: "Cumartesi 20:00'da liman meydaninda buyuk bulusma var. Herkes davetli, guvenlik onlemleri alinacak.", saat: "20:00", tarih: t, ts: n - 14400000 },
        { id: "n_baslangic_5", kategori: "Sistem", baslik: "EzoicOS Guncellemesi", detay: "Bilgisayar menusu v2.0 ile Posta, Dosyalar, Cizim, Galeri ve Haberler yenilendi. Yeni temalar eklendi.", saat: "09:45", tarih: t, ts: n - 18000000 },
        { id: "n_baslangic_6", kategori: "Sehir", baslik: "Hava Durumu", detay: "Aksam saatlerinde saganak bekleniyor. Suruculere dikkat uyarisi yapildi. Limanda dalga yuksekligi artabilir.", saat: "07:20", tarih: t, ts: n - 21600000 }
    ];
}
```
