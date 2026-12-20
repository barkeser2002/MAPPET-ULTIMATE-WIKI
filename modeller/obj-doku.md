# OBJ modelinde her parçaya ayrı PNG

[← Modeller](index.md) · [← Master](../wiki.md)

Bir OBJ modelinin her malzemesi (`.mtl` içindeki `newmtl`) kendi dokusunu alabilir. Oyunda çalışan yol morph NBT'sindeki `Materials`tir. Kaynak kod: Blockbuster 2.6.1 (`OBJParser`, `ModelOBJRenderer`); sunucu 2.7.1 kullanıyor.

## Çalışan yol: Materials

Her malzeme adı için bir anahtar:

`Materials:{Steel:"b.a:banCekic/default.png",Wood:"b.a:banCekic/default.png",Gold:"b.a:banCekic/default.png"}`

- Anahtar `newmtl` adıyla birebir aynı olmalı, büyük-küçük harf dahil. Adda `/`, `\` ya da `|` varsa `-` olur.
- Değer `b.a:<klasör>/<dosya>.png` biçiminde. `b.a:` Blockbuster model klasörünün kısa adı.
- Yalnızca `map_Kd` satırı olan malzemeler etkilenir.
- Parça başına farklı PNG (her malzeme ayrı dosya) oyunda denenmedi. Çalışan kurulumda üç parça da aynı `default.png` dosyasını gösterir.

## Model dosyası tek başına yetmez

Oyunda `map_Kd` ve `<model>/skins/<parça>/default.png` yolu doku vermedi, parça beyaz kaldı. Doku NBT'de verilmeli.

## Mtl kuralları

1. `map_Kd` yoksa parça `Kd` rengiyle boyanır.
2. `map_Kd` yalnızca bayraktır; satırdaki dosya adı okunmaz.
3. `map_Kd_path <adres>` açık adres verir. Oyunda denenmedi.

## Sık hatalar

- Eski item NBT'si yalnızca `BanCekicDoku` anahtarını taşıyordu. Modeldeki `Steel`, `Wood`, `Gold` adları eşleşmediği için doku çıkmadı.
- Model değişince oyunda `/model reload force` çalıştır.
- Döndürme ve ölçek için: [3B modeli döndürmek](3b-donme.md).
