# OBJ modelinde her parçaya ayrı PNG

[← Modeller](index.md) · [← Master](../wiki.md)

Bir OBJ modelinin her malzemesi (`.mtl` içindeki `newmtl`) kendi dokusunu alabilir. Kaynak: Blockbuster 1.12.2-2.6.1 kodu (`OBJParser`, `ModelOBJRenderer`). Oyunda denenmedi.

## Parçanın dokusu nasıl seçilir

1. `map_Kd` satırı yoksa parça `Kd` rengiyle boyanır, doku kullanılmaz.
2. `map_Kd` varsa parça doku alır. Satırdaki dosya adı yok sayılır, yalnızca "doku var" bayrağıdır.
3. Adres şu sırayla aranır, ilk bulunan kullanılır:
   - Morph'taki `Materials` tablosunda parçanın adı
   - `map_Kd_path` satırındaki adres
   - `b.a:<model>/skins/<parça>/default.png`

`<model>` modelin klasör adıdır. `b.a:` Blockbuster model klasörünün kısa adıdır.

## Örnek

```
newmtl Govde
map_Kd govde.png
newmtl Kafa
map_Kd kafa.png
map_Kd_path b.a:banCekic/kafa.png
newmtl Metal
Kd 0.50 0.50 0.60
```

- Govde: `banCekic/skins/Govde/default.png`
- Kafa: `banCekic/kafa.png`
- Metal: düz renk, doku yok

## Morph'ta geçersiz kılma

`Materials` bileşiğinde anahtar parçanın `newmtl` adı, değer adres olur:

`Materials:{Kafa:"b.a:banCekic/kafa-2.png"}`

Yalnızca `map_Kd` olan parçalar etkilenir.

## Sık hatalar

- Ad birebir eşleşmeli, büyük-küçük harf dahil. Adda `/`, `\` ya da `|` varsa `-` olur.
- Eşleşmeyen anahtar sessizce yok sayılır. Ban çekicin `Materials:{BanCekicDoku:…}` satırı böyle; modeldeki `Steel`, `Wood`, `Gold` adlarıyla eşleşmediği için etkisiz.
- `map_Kd` var ama PNG yoksa parça beyaz görünür. Ban çekiç modeli bu yüzden beyaz çıktı.
- `map_Kd_path` adresinde boşluk olmamalı; satırdaki parçalar boşluksuz birleştirilir.
