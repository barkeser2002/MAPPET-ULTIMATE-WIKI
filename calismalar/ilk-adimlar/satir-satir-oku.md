# İlk adım A2: Satır satır oku ve değiştir

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](satir-satir-oku-2.md)

**Süre:** 10 dk · **Önceki:** [A1](panel-ve-ilk-calistirma.md) · **Sonraki:** [A3](hatayi-oku.md)

## İlk scriptin ne diyor

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

| Parça | Türkçesi |
| --- | --- |
| `function main(c)` | "`main` adında bir iş tanımlıyorum. Çalışırken bana `c` diye bir şey verilecek." Mappet scripti çalıştırınca `main` adlı işi arar. |
| `{` ve `}` | İşin başı ve sonu. Arasındaki her satır bu işe aittir. |
| `var p =` | "`p` adında bir kutu aç ve içine sağdakini koy." |
| `c.getSubject()` | "Bu olayı başlatan kim?" Sen çalıştırdıysan cevap sensin. |
| `p.send("Merhaba!")` | "`p` içindeki oyuncuya bu yazıyı gönder." |
| `;` | Cümlenin noktası. Her emrin sonuna konur. |

`c` olayın kendisidir: kim başlattı, hangi dünyada oldu, yanında hangi bilgiler geldi. Bütün scriptler ona soru sorarak başlar.

## Yazılar tırnak içinde durur

Tırnak içindeki her şey yazıdır ve oyuncuya olduğu gibi gider. Tırnak dışındaki her şey emirdir. `p.send(Merhaba)` yazarsan Mappet `Merhaba` adında bir kutu arar, bulamaz ve hata verir.

## Renk ve birden çok satır

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("§aBu satır yeşil.");
    p.send("§eBu sarı, §cburası kırmızı.");
    p.sendActionBar("§bBu yazı envanter çubuğunun üstünde çıkar");
    p.sendTitle("§6Ekranın ortası");
}
```
