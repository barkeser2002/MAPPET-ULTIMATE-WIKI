# IScriptRayTrace

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Işın izlemenin sonucu: bloğa mı, varlığa mı çarptı, yoksa boşa mı gitti.

- Nasıl alınır: `varlik.rayTrace(mesafe)`, `varlik.rayTraceBlock(mesafe)`, `world.rayTrace(...)`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Hedef bulma](../../rehberler/hedefleme/index.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptRayTrace.txt](../../ai/api/IScriptRayTrace.txt)

## Ne vuruldu

- [`isMissed`](isMissed.md): Işın hiçbir şeye çarpmadı mı, söyler
- [`isBlock`](isBlock.md): Işın bloğa mı çarptı, söyler
- [`isEntity`](isEntity.md): Işın varlığa mı çarptı, söyler

## Sonuç

- [`getEntity`](getEntity.md): Çarpılan varlığı döndürür; varlığa çarpmadıysa `null`
- [`getBlock`](getBlock.md): Çarpılan bloğun koordinatını döndürür (blok durumunu değil)
- [`getHitPosition`](getHitPosition.md): Işının çarptığı tam noktayı (ondalıklı) döndürür
- [`getMinecraftRayTraceResult`](getMinecraftRayTraceResult.md): Ham Minecraft ışın sonucunu döndürür
