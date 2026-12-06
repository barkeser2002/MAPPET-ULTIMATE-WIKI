# Kod okuma K3: Marketten satın alma (codemanmarket.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](market-satin-alma.md) · [sonraki](market-satin-alma-3.md)

## Cevaplar

1. Yedi denetim, bu sırayla: ürün ekrandakiyle aynı mı, slot dolu mu, stok var mı, para yetiyor mu, eşya oluşturulabildi mi, envanterde yer var mı, para düşülebildi mi. Para altıncı denetimden sonra düşer; eşya ancak para düştükten sonra verilir, ardından stok azaltılır ve kayıt yazılır.
2. Para düşer, sonra yer olmadığı anlaşılır ve oyuncu parasını kaybeder. Kural: geri alınamayan adım (para düşme) en sona, başarısız olabilecek bütün denetimler ondan öne. Aynı kural [O3](../orta/gunluk-odul.md)'te "önce state, sonra eşya" olarak geçti.
3. Oyuncu menüye bakarken yöneticinin o slotu değiştirmesini. Oyuncu ekranda 5 elmasa kılıç görüyor; o sırada yönetim panelinden slot 50 elmaslık başka bir ürüne çevriliyor. `GORULEN` oyuncuya son gösterilen ürünün imzasıdır (kimlik, adet, fiyat, NBT). Basıldığı anda kayıttaki imza farklıysa satış yapılmaz, ekran yenilenir ve oyuncudan yeniden bakması istenir.
4. Her alanı beklenen türe ve aralığa çeker: fiyat 1 ile 999.999 arası tam sayı, stok eksi olamaz, adet en az 1, kimliği olmayan slot boş sayılır. Kayıt bu scriptin değil yönetim panelinin yazdığı veridir ve elle de düzenlenebilir. Okuyan taraf yazana güvenmez, bkz. [İ6](../ileri/veri-gocu.md).
