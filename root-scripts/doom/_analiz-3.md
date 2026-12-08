# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](_analiz-2.md) · [sonraki](_analiz-4.md)

- [doombot()](doombot.md): Doombot, 90 saniye savaşan kopyalar. Tech 30, bekleme 300 tick. [botGeri()](botGeri.md) botları geri çağırır.
- [telekinezi()](telekinezi.md): Telekinesis, bakılan varlıkları imlece hapseder. Aç ya da kapa. [firlat()](firlat.md) tutulanları bakılan yöne fırlatır.
- [portal()](portal.md): Portal. Birinci çağrı A, ikinci çağrı B, üçüncü çağrı ikisini kapatır. Magic 10.
- [bolt()](bolt.md): Mystic Bolt, seri büyü mermisi. Mermi başına Magic 4. Sürekli.
- [lanet()](lanet.md): Curse, yavaşlatan ve hasar veren lanet çemberi. Magic 20, bekleme 240 tick.
- [isin()](isin.md): Death Ray, varlıkların içinden geçen ve blok parçalayan ışın. Tech ve Magic birlikte. Sürekli.
- [ulti()](ulti.md): Judgment. Tech ve Magic 80, bekleme 1200 tick.

Sürekli yetenekler (blast, bolt, isin) ilk çağrıda başlar, ikinci çağrıda biter. Tuş kaydında "toggle" işaretliyse tetikleyici `down` değerini 1 ve 0 olarak yollar, [basildi()](basildi.md) bunu okur ve yetenek tuşa basılı tutuldukça çalışır.

## Ayarlar
Hepsi üst seviyedeki `CFG` nesnesindedir ([üst seviye](_ust-seviye.md)).

- `herkesKullansin`, `yetkililer`: kimin kullanabileceği.
- `techMax`, `magicMax`, `techYenile`, `magicYenile`, `yenileBekleme`: havuz boyutu, saniyedeki yenilenme ve harcamadan sonra yenilenmenin başlaması için geçen tick.
- `hudSahne`, `hudSahneYazi`, `hudGrafik`, `hudIndex`, `hudGenislik`, `hudAralik`, `hudZemin`, `hudZeminGrafik`: resimli ve yazılı HUD sahneleri ve görünümü.
- `doku`: resimlerin doku kütüphanesindeki klasörü (`doom/`).
- `tuslar`: fonksiyon adı ile tuş (harf, rakam ya da LWJGL kodu).
- `partikul`, `ses`, `oyuncuyaHasar`, `seriVurus`, `menzil`: genel davranış.
