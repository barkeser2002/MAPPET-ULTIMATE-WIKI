# codemanskilltree.js — analiz

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_analiz-3.md) · [sonraki](_analiz-5.md)

## Arayüz
- [duzenHesapla()](duzenHesapla.md) paneli ekrana göre kurar (400x230 ile 640x360 arası). Ekran ölçüsü ilk tıklamada ölçülür.
- İki görünüm vardır: dokulu ([cizArkaD()](cizArkaD.md), [cizAgacD()](cizAgacD.md), [dugumCizD()](dugumCizD.md)) ve dokusuz ([cizArkaV3()](cizArkaV3.md), [cizAgacV3()](cizAgacV3.md)). [cizArka()](cizArka.md), [cizAgac()](cizAgac.md) gibi adlar `CFG.dokular` değerine göre doğru olana yönlendirir.
- Sekiz sekme: altı dal, "kadim" ve bütün ağacı gösteren "harita" ([sekmeyeGec()](sekmeyeGec.md), [cizSekmeler()](cizSekmeler.md)).
- Tıklama tek alandan okunur ([tikOku()](tikOku.md)) ve düğüme eşlenir ([dugumBul()](dugumBul.md)).
- [guncelle()](guncelle.md) yalnızca değişen katmanı gönderir; menü baştan açılmaz.
- [satinAl()](satinAl.md) atalar ve puan denetiminden sonra düğümü açar, ses çalar ve [parlama()](parlama.md) ya da zirvede [zirveSinema()](zirveSinema.md) oynatır.
- HUD: [hudParca()](hudParca.md) `changeHUDMorph` ile sahnenin tek parçasını değiştirir; [atmosfer()](atmosfer.md) dala göre rengi ve parçacık katmanını ayarlar.

## Dikkat
- Düğüm kimlikleri kayıtta durur; kimlik değiştirilirse eski kayıttaki düğüm tanınmaz ve atılır.
- `CFG.yoneticiler` boşsa oyunda kimse puan veremez; yalnızca konsol ve komut bloğu çalışır.
- Dokular dış adresten indirilir; adres erişilemezse `CFG.dokular = false` ile dokusuz görünüme dönülür.
- Kurulum notu dosyanın başındadır: script `skilltree` adıyla kaydedilirse komutlar da o adla yazılır.
