# Örnek: Avcı gözü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](avci-gozu-2.md)

## Nasıl çalışıyor

- `atan2(-dx, dz)` Minecraft'ın yaw açısını verir. Bakışın yaw değeri çıkınca geriye "ne kadar sağda" kalır; `((a % 360) + 360) % 360` eksi açıyı 0 ile 360 arasına getirir.
- Parlama etkisini yakındaki herkes görür. Yalnızca kullanana göstermek için etki yerine `spawnParticles(p, tur, ...)` ile o oyuncuya özel işaret çiz.
- Liste bir kez alınır, sonra yalnızca konumlar okunur; her güncellemede yeniden tarama yapılmaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Eğilen oyuncuları listeden çıkar (`isSneaking()`), saklanmanın anlamı olsun.
- Arama yaparken yalnızca oyuncuları ya da yalnızca mobları seç; eğilerek kullanınca mod değişsin.
- Uzaklık azaldıkça kalp atışı sesi hızlansın: `block.note.basedrum` sesini uzaklığa göre aralıkla çal.

## İlgili sayfalar

- [Yön hesapları](../../rehberler/hedefleme/yon-hesaplama.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Çalışma B8: Yakındakileri say](../../calismalar/baslangic/yakindakileri-say.md)
