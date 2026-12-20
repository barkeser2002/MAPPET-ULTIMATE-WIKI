# 3B modeli dünyada döndürmek

[← Modeller](index.md) · [← Master](../wiki.md)

Dünya morph'unda `Pose`, `pitch` ya da `CustomPose` ile döndürme oyunda işe yaramadı; kafa yukarıda kaldı. Çözüm: dönüşü model dosyasına gömmek. Her 45 derecelik açı için ayrı bir model klasörü yapılır, script açıya göre birini seçer.

## Klasörler

- `models/<ad>_a000` ile `models/<ad>_a315` arası 8 klasör. Her biri aynı parçanın döndürülmüş `model.obj` dosyasını taşır.
- Her klasörde `model.mtl` (Steel, Wood, Gold; `map_Kd default.png`) ve `default.png` bulunur.
- Kök `models/<ad>/default.png` Materials değeri olarak gösterilir.

## Açıyı seçmek

Açı 45'in katına yuvarlanır, 360 ile kalanı alınır:
`a = yuvarla(açı / 45) × 45 mod 360`. Ad `<ad>_a` ve üç haneli `a` değeridir, örneğin `banCekic_a045`.

## Morph NBT

`{RemoveParentSpace:1b,ForcedSettings:0b,Name:"blockbuster.banCekic_a045",Materials:{Steel:"b.a:banCekic/default.png",Wood:"b.a:banCekic/default.png",Gold:"b.a:banCekic/default.png"},Scale:0.250f}`

- `Name`: model adı ve varyant.
- `Materials`: her OBJ malzemesi için adres. Yoksa doku çıkmaz ([OBJ parçaları](obj-doku.md)).
- `Scale`: tüm modelin boyu, ondalıklı sayı ve `f` sonekiyle. 0.250 yalnızca örnek değerdir.

## Kurallar

- Her varyant aynı `Materials` ile verilir; değişen yalnızca `Name` ve `Scale`.
- Model dosyaları değişince oyunda `/model reload force` çalıştır. Yeni model klasörü eklenince bu yetmedi; sunucunun yeniden başlatılması gerekebilir.

## Denenenler

- `CustomPose` ile takla, `Pose` ve `pitch`: oyunda kafa yukarıda kaldı.
- Varyant yolu: oyunda çalıştı.
