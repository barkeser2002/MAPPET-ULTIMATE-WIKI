# Kopya kâğıdı: Hata ayıklama

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](hata-ayiklama-2.md) · [sonraki](hata-ayiklama-4.md)

## Tetikleyiciyi tek başına deneme

1. Fonksiyonun ilk satırına yazdırma koy ve olayı oyunda yap. Yazı gelmiyorsa sorun kodda değil bağlamadadır.
2. Geliyorsa gelen değerleri gör: `c.send(c.getValues().keySet().toString());`
3. Aynı olayı elle ver: `/mp script exec @s maden main {block:"minecraft:iron_ore",x:10,y:64,z:5}`. Artık her deneme tek komuttur.
4. Elle verirken subject sensin, object boştur. İkinci varlık isteyen script için oyunda denemek gerekir.

Değerlerin yazımı bozuksa komut uyarmaz, `getValue` boş gelir. Hangi tetikleyici ne verir: [tetikleyiciler](tetikleyiciler.md).

## Hangi mesaj ne demek

| Mesajda geçen | Kısaca | Ayrıntı |
| --- | --- | --- |
| `Expected ... but found ...` | Yazım hatası, dosya hiç okunmadı | [ES5 karşılıkları](es5-karsiliklari.md) |
| `is not defined` | Ad yanlış ya da değişken yok | [hata mesajları](../sss/hata-mesajlari-3.md) |
| `is not a function` | Nesnede o adda çağrı yok | [Java listesi](../calismalar/hata-avi/java-listesi.md) |
| `of null`, `null has no such function` | Bir önceki çağrı boş döndü | [özne yok](../calismalar/hata-avi/ozne-yok.md) |
| `from undefined` | Dizide o sıra, nesnede o anahtar yok | [döngüde son değer](../calismalar/hata-avi/dongude-son-deger.md) |
| `method signatures` | Argüman sayısı ya da türü yanlış | [hata mesajları](../sss/hata-mesajlari-4.md) |
| `has no main function` | Fonksiyon adı yanlış ya da dosya yazım hatası yüzünden yüklenmedi (`/mp script errors <ad>`); 1.3.38'den eski sürümde yanında `NullPointerException` yazıyorsa asıl hata odur | [script çalışmıyor](../sss/script-calismiyor.md) |
| Mesaj yok, döngü durdu | Zamanlanan fonksiyon hata verdi | [zamanlama](../sss/zamanlama-sorunlari.md) |
