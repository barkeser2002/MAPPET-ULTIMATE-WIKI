# thanosay.js — analiz

[← thanosay.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Akıllı tuş mantığı vardır: ay yoksa çağırır, ay eldeyse fırlatır. Çarpma anında şok dalgası, hasar ve savrulma olur.

## Giriş noktaları
- [main()](main.md): ayı çağırır ya da fırlatır.
- [cagir()](cagir.md): yalnızca çağırır.
- [firlat()](firlat.md): yalnızca fırlatır.
- [iptal()](iptal.md): ayı dağıtır.
- [panel()](panel.md): paneli açar.
- [boot()](boot.md): isteğe bağlı oyuncu girişi tetikleyicisi.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
Dosyada açıklamalı 17 ayar var; ilk 14 tanesi:
- `CFG.yetkililer` (`[]`): boş = scripti çalıştıran herkes kullanır; isim yazarsan sadece onlar
- `CFG.boyut` (`4`): ayın yarıçapı (blok)
- `CFG.tutmaYuk` (`9`): elindeyken başının kaç blok üstünde dursun
- `CFG.tutmaIleri` (`2`): ve kaç blok ileride
- `CFG.tutmaSn` (`20`): en fazla kaç saniye tutabilirsin (sonra dağılır)
- `CFG.cekmeTick` (`70`): ayın gökten inme süresi (20 tick = 1 sn)
- `CFG.hiz` (`3.0`): fırlatılınca en yüksek hız (blok/tick)
- `CFG.yonlenme` (`0.12`): kilitlendiği hedefi takip gücü (0 = düz gider, 0.5 = çok yönlenir)
- `CFG.patlama` (`6`): vanilla patlama gücü (0 = kapalı)
- `CFG.hasarYaricap` (`12`): şok dalgası hasar yarıçapı (blok)
- `CFG.hasar` (`300`): merkezdeki en yüksek hasar
- `CFG.arazi` (`false`): true: patlama blokları da yok eder
- `CFG.oyuncular` (`true`): oyunculara da hasar versin mi
- `CFG.kalite` (`24`): tick başına ay yüzeyi parçacık sayısı (12 düşük, 24 orta, 48 yüksek)

## Dikkat
- Dosyada `numIn` fonksiyonu iki kez tanımlıdır; JavaScript sonuncusunu kullanır.

## İlgili rehberler
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
