# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 4/10 · [önceki](index-3.md) · [sonraki](index-5.md)

## Bakış ve ışın

- [`getLook`](getLook.md): Baktığı yönün birim vektörünü döndürür
- [`rayTrace`](rayTrace.md): Bakış yönünde ışın gönderir ve çarptığı ilk şeyi döndürür: blok, varlık ya da hiçbiri
- [`rayTraceBlock`](rayTraceBlock.md): `rayTrace` gibidir ama varlıkları yok sayar; yalnızca blok arar
- [`getRotations`](getRotations.md): Dönüş açılarını döndürür: `x` pitch (dikey), `y` yaw (yatay), `z` baş yaw'ı
- [`setRotations`](setRotations.md): Varlığı verilen açılara çevirir
- [`getPitch`](getPitch.md): Dikey bakış açısını döndürür: -90 yukarı, 0 düz, 90 aşağı
- [`getYaw`](getYaw.md): Yatay dönüş açısını derece olarak döndürür: 0 güney, 90 batı, 180 kuzey, 270 (-90) doğu
- [`getYawHead`](getYawHead.md): Başın yatay açısını döndürür
- [`getEyeHeight`](getEyeHeight.md): Gözün ayaktan yüksekliğini döndürür (oyuncuda 1.62, eğilince daha az)
- [`lockRotation`](lockRotation.md): Bakışı verilen açıda tutar; `unlockRotation` çağrılana kadar dönemez
- [`unlockRotation`](unlockRotation.md): `lockRotation` ile konan bakış kilidini kaldırır
- [`isRotationLocked`](isRotationLocked.md): Bakış kilidi açık mı, söyler
