# Örnek: Işınlanma isteği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](isinlanma-istegi-3.md)

## Nasıl çalışır

- İstek `mappet.set` ile bellekte, hedef oyuncunun UUID'siyle tutulur. Sunucu kapanınca silinmesi sorun değildir.
- Bir oyuncunun cevaplamadığı istek varken ikincisi kabul edilmez. Yoksa ikinci istek birinciyi ezer, hedef ilk düğmeye tıklayınca yanına başkası gelirdi.
- `cevap` kaydı önce siler, sonra işler. Düğmeye iki kez tıklamak ikinci kez ışınlamaz.
- Düğme, tıklayan oyuncuya `!kabul` yazdırır. Mesajı yine bu script yakalar, ayrı bir yetki gerekmez.

## Geliştirme fikirleri

- Kabulden sonra gidecek oyuncuyu [spawn örneğindeki](spawn-noktasi.md) gibi üç saniye beklet.
- `!git kapat` ile istek almayı kapatan bir state ekle.
- Dövüşten kaçmayı önlemek için son 10 saniyede hasar alanın isteğini reddet.

## İlgili sayfalar

- [Geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
- [Mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
