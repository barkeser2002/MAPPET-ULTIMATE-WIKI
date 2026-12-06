# SNBT metnini elle ayrıştırma

[← Teknikler](index.md) · [← Master](../wiki.md)

Morph SNBT'si JSON değildir (`1b`, `0.5f`, tırnaksız anahtarlar); `JSON.parse` ile okunamaz. İçinden tek bir bloğu çıkarıp gerisini aynen korumak için birkaç küçük tarayıcı yeter.

## Parçalar
- Eşleşen ayraç: açılan `{` konumundan derinlik sayarak kapanan `}` bulunur; tırnak içi sayılmaz, `\` kaçışı atlanır. [eslestir()](../root-scripts/dovus/eslestir.md)
- En dış düzeyden bölme: `[` ve `{` derinliği 0 iken görülen virgüllerden bölünür. [ustSeviyeBol()](../root-scripts/dovus/ustSeviyeBol.md)
- Sayı dizisi: `f`, `d` ekleri ve boşluklar atılıp `parseFloat` uygulanır. [sayiDizisi()](../root-scripts/dovus/sayiDizisi.md)
- Geri yazma: sayılar sabit basamakla ve `f` ekiyle yazılır. [sayilar()](../root-scripts/dovus/sayilar.md)

## Bloğu değiştirip gerisini koruma
[poseAyir()](../root-scripts/dovus/poseAyir.md) metni üçe ayırır: bloktan önceki kısım (`once`), blok, sonraki kısım (`sonra`). Yeni metin `once + yeniBlok + sonra` olarak kurulur; morph'un diğer alanları (model adı, kaplama) dokunulmadan kalır.

## Dikkat
- Blok yoksa metnin başındaki `{` ardına eklenir; arkada başka alan varsa araya virgül gerekir ([varsayilanBaz()](../root-scripts/dovus/varsayilanBaz.md) içindeki `virgul`).
- `-0.00` yazmamak için yuvarlanan sayıya `+ 0` eklenir.
- Alan alan okumak için `mappet.toNBT(morph)` yolu da var ([`IScriptFactory.toNBT`](../api/IScriptFactory/toNBT.md); örnek: [EyeHarvest.js](../scripts/EyeHarvest/index.md)). Metin yöntemi burada tüm bloğu tek seferde yeniden yazmak için seçilmiş.
