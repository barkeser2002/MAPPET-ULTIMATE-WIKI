# SSS: Hatalı satır, doğru satır

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](hatali-dogru-2.md)

Scriptindeki satıra benzeyeni bul, sağındakiyle karşılaştır. Mesajlar Nashorn'un bilinen metinleridir ve oyunda tek tek üretilip kopyalanmadı; sürüme göre birkaç kelime değişebilir. Mesajların ayrıntılı anlamı: [hata mesajları](hata-mesajlari.md).

## Hatalı yazım: dosya hiç açılmıyor

Bu grupta hiçbir satır çalışmaz. Mesaj `Expected`, `Missing` ya da `Invalid` ile başlar.

| Yazılan | Mesajda geçen | Doğrusu |
| --- | --- | --- |
| `let puan = 5;` (Mappet'in eski sürümünde) | `Expected ; but found puan` | `var puan = 5;` |
| `function (e) => { ... }` ya da `e => ...` | `Expected ... but found ...` | `function (e) { ... }` |
| `` `Selam ${ad}` `` (ters tırnak) | `Expected ... but found ...` | `"Selam " + ad` |
| `p.send("Can: " can);` | `Expected , but found can` | `p.send("Can: " + can);` |
| `p.send("Merhaba);` | `Missing close quote` | `p.send("Merhaba");` |
| `if (can < 5 {` | `Expected ) but found {` | `if (can < 5) {` |
| Son `}` unutulmuş | `Expected } but found eof` | Her `{` için bir `}` |
| `var tablo = { ad: "Kum" adet: 3 };` | `Expected , but found adet` | `{ ad: "Kum", adet: 3 }` |
| `var class = 2;` | `Expected ident but found class` | `var sinif = 2;` |
| Fonksiyonun dışında `return;` | `Invalid return statement` | `return` satırını fonksiyonun içine al; çoğu zaman fazladan bir `}` vardır. |
| Kıvrık tırnak: `p.send(“Selam”);` | `Expected ... but found ...` | Düz tırnak: `p.send("Selam");` |

Kıvrık tırnak, kodu Word'den ya da bazı sohbet uygulamalarından kopyalayınca gelir. Kodu düz metin alanından kopyala.
