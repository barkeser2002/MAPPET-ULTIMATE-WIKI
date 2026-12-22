# İlk adım A3: Bozup düzelt: hata mesajını okuma

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hatayi-oku-2.md)

**Süre:** 15 dk · **Önceki:** [A2](satir-satir-oku.md) · **Sonraki:** [A4](degiskenler.md)

Herkes hata yapar; deneyimli olanın farkı mesajı okumasıdır. Bu derste scripti bilerek bozacaksın. Her değişiklikten sonra sohbetten çalıştır (`/mp script exec @s ilk`), mesaja bak, sonra düzelt.

## Mesaj nasıl okunur

Mesajda üç şey ara:

1. **Script adı**: hata hangi dosyada.
2. **Satır numarası**: iki nokta ile ayrılmış sayıların ilki. `ilk.js:5:6` beşinci satır, altıncı karakter demektir.
3. **Açıklama**: İngilizce kısa bir cümle.

Hata her zaman o satırda olmayabilir. Unutulmuş bir parantez, çoğu zaman bir sonraki satırda fark edilir. O satır doğru görünüyorsa bir üstüne bak.

## Beş deney

Başlangıç kodu her deneyde aynı:

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

| Ne yap | Mesajda geçen | Anlamı |
| --- | --- | --- |
| `p.send` yerine `p.sent` yaz | `is not a function` | Bu adda bir emir yok. Yazım hatası. |
| `p.send` yerine `k.send` yaz | `"k" is not defined` | `k` adında bir kutu açılmamış. |
| Son `}` işaretini sil | `Expected } but found eof` | Dosya bitti (`eof`: dosya sonu) ama açılan parantez kapanmadı. |
| Kapanan tırnağı sil | `Missing close quote` | Yazının bittiği yer belli değil. |
| `main` yerine `mian` yaz | `has no main function` ve `No such function main` | Mappet çalıştıracağı işi bulamadı. |

Cümleler Mappet sürümüne göre biraz değişebilir; ayırt edici kelimeler aynıdır. Daha uzun liste: [hata mesajları](../../sss/hata-mesajlari.md), örnek kodla birlikte: [hatalı satır, doğru satır](../../sss/hatali-dogru.md).
