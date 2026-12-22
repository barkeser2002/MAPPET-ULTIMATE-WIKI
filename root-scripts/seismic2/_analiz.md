# seismic2.js — analiz

[← seismic2.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Alandaki varlıklar, kullanan dahil, 150 hasar alıp dışa ve yukarı savrulur. Dikey yarıçap 1 olduğu için yalnızca ayak hizasındaki tek katman işlenir ve duman bir kez çıkar. Kod `setBlock(x, y, z, blok)` sırasını kullanır; API sırası `setBlock(blok, x, y, z)` olduğundan bu satırlar düzeltilmeden blok kaldırma ve onarım çalışmaz.

## Giriş noktaları
- [main()](main.md): patlamayı başlatır.

## Ayarlar
- `RADIUS_H` (`20`): yatay yarıçap -> 50 blok çap
- `RADIUS_V` (`1`): dikey yarıçap -> 30 blok toplam yükseklik
- `LAYER_DELAY` (`1`): her dikey katman kaç tick arayla açılır (merkezden dışa)
- `RESTORE_DELAY` (`2*60*20`): 2 dakika = 2400 tick
- `DAMAGE` (`150`): damage() fonksiyonuna verilen hasar puanı
- `LAUNCH_UP` (`1`): fırlatmadaki dikey güç
- `LAUNCH_SIDE` (`5`): fırlatmadaki yatay (merkezden uzaklaşma) güç

## Dikkat
- Üstteki açıklama eski değerleri anlatır. Geçerli değerler ayarlardakilerdir: yatay yarıçap 20, dikey yarıçap 1, hasar 150.
- Onarımdan önce sunucu kapanırsa bloklar geri gelmez.
- Dosyada `main` iki kez tanımlıdır; geçerli olan sonuncusudur.

## İlgili rehberler
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
