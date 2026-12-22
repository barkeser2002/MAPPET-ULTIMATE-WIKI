# Örnek: Yere çakılma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yere-cakilma-3.md)

## Nasıl çalışıyor

- İnişte `isOnGround()` ilk üç turda sorulmaz: sıçrama ya da iniş yeni başlarken istemciden gelen "yerdeyim" bilgisi hâlâ eskidir ve güç anında biterdi.
- Güç, fırlatma anındaki değil inişin başladığı yükseklikten hesaplanır; sıçramadan kullanınca zayıf, uçurumdan atlayınca güçlü çalışır.
- `setFallDistance(0)` her tick yazılır, çünkü mesafe her tick yeniden birikir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Çakıldığın yerde blokları kısa süreliğine kırıp geri koy, bkz. kır ve onar rehberi.
- Havadaki hedeflerin üstüne in: `cakil` içinde bakılan canlının konumuna doğru yatay hız ekle.
- [Çifte zıplama](cifte-ziplama.md) ile birleştir: iki kez zıpla, sonra çakıl.

## İlgili sayfalar

- [Kır ve onar](../../rehberler/bloklar/kir-ve-onar.md)
- [Çalışma O6: Genişleyen şok dalgası](../../calismalar/orta/genisleyen-halka.md)
- [Ekran sarsıntısı](../../teknikler/ekran-sarsintisi.md)
