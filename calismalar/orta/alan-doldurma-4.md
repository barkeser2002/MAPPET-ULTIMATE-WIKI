# Çalışma O13: İki köşeyle alan doldurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](alan-doldurma-3.md)

## Neden böyle

- `kose1` ile `kose2` tek satırlık iki kapıdır, işi `kose(c, n)` yapar. Komuttan fonksiyona argüman geçirmek yerine iki ad vermek kullanmayı kolaylaştırır.
- Hacim `+ 1` ile hesaplanıyor: 5'ten 7'ye üç blok vardır (5, 6, 7).
- Sınır denetimi okumadan önce. Yanlışlıkla haritanın iki ucunu seçen oyuncu milyonlarca blokluk bir döngüyle sunucuyu dondururdu.
- Yedek `mappet.set` ile bellekte. Sunucu kapanınca kaybolur; geri alma için bu yeterlidir ve state dosyasını şişirmez.
- Sandık gibi içi dolu blokların içeriği yedeklenmez: `getBlock` yalnızca blok türünü verir. Sayfanın ilk sorusu bu.

## Kendini sına

1. Alanda sandık, tabela gibi bir blok varsa doldurmayı reddet (`world.hasTileEntity(x, y, z)`).
2. `cerceve` fonksiyonu ekle: yalnızca dış kabuk dolsun. Bir blok kabukta mı sorusunu tek koşulla yaz.
3. Scripti yalnızca yaratıcı kipteki oyuncular çalıştırabilsin. Denetimi kaç yere yazman gerekti, bire nasıl indirirsin?
