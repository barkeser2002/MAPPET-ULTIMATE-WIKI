# Çalışma B7: İlk menü: not defteri

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ilk-menu-2.md)

## Neden böyle

- `rx(0.5, -90)` ekranın yatay ortasından 90 piksel sola demektir. Bütün bileşenler aynı orta noktaya göre yerleştiği için menü her çözünürlükte ortada durur.
- `textbox(kayitli, 60)`: ilk değer ve en çok 60 karakter. `openUI(ui, true)` ilk değerleri veriye baştan yazar; kutuya hiç dokunulmadan "Kaydet"e basılsa da metin okunur.
- Kurma işi `ac` fonksiyonunda. "Sil" aynı fonksiyonu yeniden çağırır; açık menünün üstüne `openUI` çağrılınca eskisi yenisiyle değişir. Kutuyu yerinde boşaltmaya uğraşmaktan daha sağlamdır: ekrandaki yazı ile `getData` içindeki değer kesin olarak aynı kalır.
- `getString` kayıt yokken boş dizgi döner; ilk açılışta kutu boş gelir, ayrıca denetim gerekmez.
- `ctx.isClosed()` oyuncu ESC ile kapattığında gelen son çağrıyı ayıklar.

## Kendini sına

1. Kutunun altına kaç karakter yazıldığını gösteren bir etiket ekle ve her tuşta güncelle (`son === "metin"` dalı).
2. Notu oyuncuya özel değil sunucuya ortak yap: bir "duyuru panosu".
3. Üç ayrı not yuvası yap; hangi yuvanın açık olduğunu state'te tut. Kalıp: [sekmeli panel](../../rehberler/arayuz/sekmeli-panel.md).
