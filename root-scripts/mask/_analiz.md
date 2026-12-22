# mask.js — analiz

[← mask.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Atölyede envanterdeki bir eşya seçilip mühürlenir; eşyaya gizli bir NBT işareti, ad ve açıklama eklenir. Gözcü döngüsü maskeyi takanları izler ve belirlenen kişiden gizler.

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

## Dikkat
- Kimden gizlenileceği `grandMasters` listesindedir ve panelden de değiştirilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Eşya oluşturma ve verme](../../rehberler/envanter/esya-olusturma.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
