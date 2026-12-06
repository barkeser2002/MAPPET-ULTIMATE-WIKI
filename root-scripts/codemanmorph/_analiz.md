# codemanmorph.js — analiz

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Sunucuya giren oyuncuya karakterini seçtirir: erkek ya da kadın beden modeli ve oyuncunun kendi yüklediği skin adresi. Seçim kaydedilir, her girişte ve boyut değişiminde geri giydirilir; kaydı olan oyuncu morph'unu çıkaramaz.

## Giriş noktaları
- [menu()](menu.md): seçim menüsünü açar. Morph'u olmayan oyuncuda menü kapatılamaz.
- [morphKontrol()](morphKontrol.md): `player_login`. Kayıtlı skini sessizce geri giydirir; kayıt yoksa menüyü açar.
- [menuHandler()](menuHandler.md): menünün tıklama işleyicisi.
- [demorphEngel()](demorphEngel.md): Forge olayı `mchorse.metamorph.api.events.MorphEvent.Pre`. Morph çıkarmayı iptal eder.
- [boyutDegisti()](boyutDegisti.md): Forge olayı `PlayerChangedDimensionEvent`. 10 tick sonra morph'u geri yükler.

Son ikisi için Mappet ayarlarında Forge tetikleyicileri açık olmalıdır.

## Ayarlar: `CONFIG`
- `morphErkek`, `morphKadin`: beden modelleri (`blockbuster.fred`, `blockbuster.alex`).
- `yuklemeUrl`: oyuncuya skinini yüklemesi için gösterilen site.
- `olay`: karakter mühürlenince tetiklenen Mappet olayı (`karakter_olustu`).
- `skinMax` (320): skin adresinin en uzun hali.
- `girisGecikme` (40): girişten sonra kaç tick beklenir; istemci hazır olsun diye.
- `yaraticiDemorphSerbest`: Yaratıcı moddakiler morph çıkarabilsin mi.
- `ACI_AYARLARI`: önizleme kamerasının dört açısı (ön, sol, sağ, yakın).
