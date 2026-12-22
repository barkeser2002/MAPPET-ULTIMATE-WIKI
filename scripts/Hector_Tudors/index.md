# Hector_Tudors.js

[← Master](../../wiki.md) · Ham kod: [Hector_Tudors.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Hector_Tudors.js)

Menülü güç seti. Kod başlığı 20 dese de tabloda 100 yetenek var: mermi, ışın, patlama, çekim, dondurma, şifa, ışınlanma, klon, kalkan, alan. Bekleme süreleri 0,6 ile 55 saniye arasındadır. Yeni sürümü: [bariskeser_skills](../../root-scripts/bariskeser_skills/index.md).

**Çalıştırma:** Eşyanın sağ tıkına `main` bağlanır: eğilip sağ tık menüyü açar, düz sağ tık seçili yeteneği kullanır. Elle: `/mp script exec @p Hector_Tudors`.

**Ayarlar:**

- `SKILLS`: yetenek tablosu; `cd` bekleme süresi (ms); 41-100 için `cfg` hasar ve menzil

**Dikkat:**

- Yetki denetimi yok; yakındaki oyuncular da hedef olur.
- 2 numaralı ışın 8 blok içindekini doğrudan öldürür, 14 bloğa kadar 200 hasar verir.
- Aç/kapat yetenekler `effect` komutunu oyuncunun kendi yetkisiyle çalıştırır; yetkisiz oyuncuda etkisizdir.

Mappet API: `createUI`, `createMorph`, `getParticleType`, `getPotion`, `playSound`, `createBlockState`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (22 parça)
- [main()](main.md)
- [castSelected()](castSelected.md) (2 parça)
- [openMenu()](openMenu.md) (2 parça)
- [menuHandler()](menuHandler.md)
- [styleButton()](styleButton.md)
- [selLabel()](selLabel.md)
- [nowMs()](nowMs.md)
- [metaOf()](metaOf.md)
- [guard()](guard.md)
- [title()](title.md)
- [fx()](fx.md)
- [head()](head.md)
- [showHead()](showHead.md)
- [avatar()](avatar.md)
- [showAvatar()](showAvatar.md)
- [yawTo()](yawTo.md)
- [dist3()](dist3.md)
- [lookBasis()](lookBasis.md)
- [aimPoint()](aimPoint.md)
- [enemies()](enemies.md)
- [hurt()](hurt.md)
- [boom()](boom.md)
- [cast_headcannon()](cast_headcannon.md)
- [cast_apocalypse()](cast_apocalypse.md) (3 parça)
- [cast_lightning()](cast_lightning.md)
- [cast_detonation()](cast_detonation.md)

[sonraki → index-2](index-2.md)
