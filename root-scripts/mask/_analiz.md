# mask.js — analiz

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Atölyede envanterdeki bir eşya seçilip mühürlenir; eşyaya gizli bir NBT işareti, ad ve açıklama eklenir. Gözcü döngüsü maskeyi kafasına takanları izler; biri belirlenen kişinin 40 blok içinde ve görüş açısındaysa o kişiye körlük verir. Panelden, körlük yerine maskelinin görünmez olduğu mod da seçilebilir.

## Giriş noktaları
- [main()](main.md): atölye ve güç panelini açar.
- [power()](power.md): panel açmadan gücü kullanır.
- [boot()](boot.md): oyuncu girişi tetikleyicisi; gözcü döngüsünü başlatır.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `CFG.grandMasters` (`["OyuncuAdi"]`): gozunden kaybolunan kisi(ler); GUI'den de degistirilebilir
- `CFG.forgers` (`[]`): muhur basabilecek oyuncular (+ Athena yoneticileri ve RP yetkilileri)
- `CFG.owners` (`[]`): ayarlari degistirebilen yoneticiler (+ Athena yoneticileri)
- `CFG.hideMode` (`"blind"`): blind = Kor etkisi | invis = maskeli gorunmez olur | both | off
- `CFG.range` (`40`): menzil (blok)
- `CFG.cone` (`110`): Grand Master'in "gorus acisi" (derece, tam aci)
- `CFG.stunSeconds` (`20`): carptirma suresi
- `CFG.cooldownSeconds` (`90`): maskeli kisinin gucu tekrar kullanma bekleme suresi
- `CFG.stunLevel` (`6`): yavaslik seviyesi: 2 hafif, 4 orta, 6 tam hareketsiz
- `CW` (`384`): icerik satir genisligi
