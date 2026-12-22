# Çalışma İ9: Tur yöneticisi (durum makinesi)

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](tur-yoneticisi-3.md)

## Neden böyle

- `ASAMA[t.asama](c, t)`: aşama adı doğrudan fonksiyonu seçer. Yeni aşama eklemek yeni bir satır eklemektir, uzayan bir `if` zinciri değil.
- Geçişler yalnızca `gec` içinde. "Oyun başlarken ne olur" sorusunun tek adresi vardır; ışınlamayı iki farklı yerden iki kez yapma olasılığı kalmaz.
- `kalan` her aşamada ortaktır ve geçişte baştan kurulur. Aşama başına ayrı sayaç tutsaydık birini sıfırlamayı unutmak kolay olurdu.
- `olum` turu bitirmez, yalnızca listeden düşer. Kararı bir saniye içinde saat verir. Aynı anda ölen son iki kişi böylece doğru sonucu, beraberliği verir.
- `katil` içindeki `t.saat` denetimi nabızdır: saat üç saniyedir atmadıysa döngü ölmüştür ve yeniden başlatılır.
- Durum `mappet.set` ile bellekte. Sunucu kapanınca tur zaten biter; dosyaya yazmak yarım kalmış turu diriltirdi.

## Kendini sına

1. Oyuncuları turdan önceki yerlerine geri gönder. Konumu hangi geçişte saklar, hangisinde geri verirsin? Elenen oyuncu ne olacak?
2. Berabere biterken kalan herkesi yaz. Tek satır değişiklik yeter mi?
3. `ayril` fonksiyonu ekle: sayımda listeden çıkarsın, oyunda elensin.
4. İki arena olsun. `tur()` fonksiyonuna hangi arena olduğunu nasıl söylersin?
