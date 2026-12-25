# Özel alan: Olaylar, tuşlar ve zamanlayıcı

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 5/5 · [önceki](olaylar-ve-tuslar-4.md)

## Zamanlayıcı

Kutuya saniye yazılır, 0 kapatır, en çok 3600 yazılır. Ondalık olabilir: `0.5` yarım saniyedir. En kısa süre 50 ms'dir; kurucular bunu yükseltebilir.

Zamanlayıcı sen oyundayken işler. İlk çalışma, girdikten sonra bir süre dolunca olur. İşlem hakkın o an bitmişse çalışma biraz gecikir, bkz. [sınırlar](sinirlar.md).

## Koddan başlatma

`executeScript` ve `scheduleScript` ortak scriptteki gibidir. Ad önce kendi alanında aranır:

```javascript
function main(c)
{
    c.getSubject().executeScript("selam", "ver");
    c.scheduleScript("sonra", 40);
}

function sonra(c)
{
    c.getSubject().send("İki saniye geçti");
}
```

[`c.getServer().executeScript`](../api/IScriptServer/executeScript.md) da scripti başlatır ama oyuncuyu taşımaz: başlayan fonksiyonda `c.getSubject()` `null` olur.

Zamanlanmış bir fonksiyonun içinden yeniden zamanlarsan süre bir tick uzun sürer, bkz. [gecikmeli çalıştırma](../rehberler/zamanlama/gecikmeli-calistirma.md).

Bir scripti silersen ya da olaylarını kapatırsan zamanladığı fonksiyonlar da iptal olur.
