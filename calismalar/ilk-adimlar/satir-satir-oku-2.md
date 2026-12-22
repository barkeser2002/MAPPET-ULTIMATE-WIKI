# İlk adım A2: Satır satır oku ve değiştir

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](satir-satir-oku.md)

- `§` işareti ve ardından gelen harf rengi seçer. Türkçe klavyede `§` yoktur; buradan kopyala. Bütün renkler: [renk kodları](../../kopya-kagidi/renk-kodlari.md).
- Emirler yukarıdan aşağı sırayla çalışır.
- Sohbet, aksiyon çubuğu ve başlık yazının üç ayrı yeridir: [mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md).

## Yorum satırı

`//` işaretinden sonrası Mappet için yoktur; yalnızca okuyan insan içindir. Kendine not bırakmak ya da bir satırı silmeden kapatmak için kullan:

```javascript
function main(c)
{
    var p = c.getSubject();

    // p.send("Bu satır çalışmaz, çünkü yorum.");
    p.send("Yalnızca bu görünür.");   // satır sonuna da yazılabilir
}
```

## Alışkanlıklar

- Süslü parantezin içini dört boşluk içeriden yaz. Kod aynı çalışır ama neyin neyin içinde olduğu görünür.
- Açtığın her `(`, `{` ve `"` işaretini hemen kapat, sonra arasını doldur.
- Büyük ve küçük harf ayrıdır: `getsubject` ile `getSubject` aynı şey değildir.

## Kendini sına

1. Sohbete üç satırlık, üç renkli bir karşılama yaz.
2. Başlığın altına küçük bir alt başlık koy. İpucu: `p.sendSubtitle("...")` satırı `sendTitle` satırından önce gelmeli.
3. Bir satırı yorum yaparak kapat, çalıştır, sonra yeniden aç.
