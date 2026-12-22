# dashh.js — analiz

[← dashh.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Döngü her tick çalışır ve oyuncu nesnesini yeniden alır; eski nesneyi saklamak uzun süren döngülerde "Entity cannot be found" hatası verir. Kullanılan yöntemlerin çoğu, sürüm farkına karşı yedekleriyle denenir.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Ayarlar
- `HUCUM.SPEED_AMPLIFIER` (`5`): Hiz seviyesi (0=Speed I, 2=Speed III, vs.)
- `HUCUM.HIT_RADIUS` (`2`): oyuncu etrafinda ne kadar mesafedeki dusmanlar vurulsun
- `HUCUM.HASAR` (`10.0`): dogrudan hasar miktari (kalp degil, ham deger - 2.0 = 1 kalp) - dusuruldu
- `HUCUM.FIRLATMA_YATAY` (`21.6`): oyuncudan uzaga yatay firlatma gucu
- `HUCUM.FIRLATMA_DIKEY` (`1`): yukari firlatma gucu (ucma hissi)
- `HUCUM.TARAMA_ARALIK_TICK` (`1`): kac tick'te bir hasar/firlatma taramasi yapilsin (~0.3 sn)

## Dikkat
- Vurulan oyuncuda `Bayiltma3` olayını tetikler; bu olay yoksa o kısım etkisizdir.
- Yakındaki varlıkları bulmak ve hasar vermek için birkaç yöntem adı sırayla denenir; Mappet'te çalışan `getEntities` ve `damage` ilk sıradadır.

## İlgili rehberler
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
