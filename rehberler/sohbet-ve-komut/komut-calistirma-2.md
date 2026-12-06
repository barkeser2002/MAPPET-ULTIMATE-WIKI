# Rehber: Komut çalıştırma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](komut-calistirma.md) · [sonraki](komut-calistirma-3.md)

Koordinat yazarken sayıyı kısalt: `x.toFixed(2)`. Uzun ondalıklar ve bilimsel gösterim (`1e-7`) komutu bozar.

Biçimli ve tıklanabilir mesaj `tellraw` ile gönderilir:

```javascript
function jsonKacis(t)
{
    return String(t).replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/[\r\n]+/g, " ");
}

function tiklanabilir(c, ad, metin, komut)
{
    var j = '{"text":"' + jsonKacis(metin) + '","color":"gold",'
          + '"clickEvent":{"action":"run_command","value":"' + jsonKacis(komut) + '"},'
          + '"hoverEvent":{"action":"show_text","value":"Tıkla"}}';

    c.executeCommand("/tellraw " + ad + " " + j);
}

tiklanabilir(c, p.getName(), "[Kabul et]", ".kabul");
```

Tıklanınca oyuncu `value` içindeki metni kendisi yazmış sayılır. `/` ile başlamayan metin sohbete gider ve [sohbet komutu](sohbet-komutu.md) scriptin yakalar; yetkisiz oyuncuya düğme vermenin en temiz yolu budur.

JSON'u elle birleştirmek yerine nesneden üretmek kaçış hatalarını tümden önler:

```javascript
var j = JSON.stringify({ text: metin, color: "gold", bold: true });

c.executeCommand("/tellraw " + ad + " " + j);
```

Bu wiki'deki Mappet sürümünde script komutları bir güvenlik süzgecinden geçer: `op`, `deop`, `whitelist`, `ban`, `pardon`, `stop`, `reload`, `save-off` gibi yetki ve sunucu yönetimi komutları scriptten çalışmaz, `execute` içine sarılsa da. Ayrıntı [güvenlik sayfasında](../../guvenlik/index.md).

Dikkat edilecekler:

- Oyuncudan gelen metni komuta eklerken dikkat et. Ad yerine geçen değerde boşluk varsa komutun geri kalanı kayar. Adları sunucudan al (`p.getName()`), sohbetten gelen değeri doğrudan komuta koyma.
