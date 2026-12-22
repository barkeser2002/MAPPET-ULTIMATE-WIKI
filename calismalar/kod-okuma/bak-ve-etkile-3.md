# Kod okuma K6: Beş kısa script (bak ve etkile)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](bak-ve-etkile-2.md)

8. Süresizdir; DeicideUnFreeze çalışana kadar sürer. Kilit varlığın kalıcı verisinde durduğu için çıkıp girmek ve sunucuyu yeniden başlatmak çözmez, bkz. [dondurma](../../rehberler/hareket/dondurma.md).

## Bu scriptten alınacaklar

- Kısa script kötü script değildir. Beşi de tek iş yapar ve elemeleri başta toplar.
- "Aç" scripti yazıyorsan "kapat" scriptini de o gün yaz. DeicideFreeze'in yanında DeicideUnFreeze'in olması bundandır.
- Aynı 30 satır iki dosyada varsa üçüncüsünü kopyalamadan önce ortak bir fonksiyon düşün.

## Değiştir

1. FarawayKick'e yetki denetimi ekle ve atmadan önce hedefin adını sohbete yaz.
2. İki scripti tek dosyada birleştir: ortak `hedefBul(p)` fonksiyonu, `at` ve `yarila` adlı iki giriş.
3. DeicideFreeze'i 5 saniye sonra kendiliğinden çözülecek hale getir: [O2](../orta/sureli-dondurma.md).
