# IScriptNpc

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](index-2.md) · [sonraki](index-4.md)

## Savaş ve dayanıklılık

- [`setDamage`](setDamage.md): Vuruş hasarını ayarlar
- [`getDamage`](getDamage.md): Vuruş hasarını döndürür
- [`setDamageDelay`](setDamageDelay.md): İki vuruş arasındaki bekleme süresini (tick) ayarlar
- [`getDamageDelay`](getDamageDelay.md): İki vuruş arasındaki bekleme süresini döndürür
- [`setAttackRange`](setAttackRange.md): Durumdaki `SightDistance` ayarını yazar
- [`getAttackRange`](getAttackRange.md): `setAttackRange` ile yazılan değeri döndürür; davranışa etkisi yoktur
- [`setInvincible`](setInvincible.md): Hasar almazlığı açar ya da kapatır
- [`isInvincible`](isInvincible.md): NPC hasar almaz mı, söyler
- [`setKillable`](setKillable.md): Öldürülebilirliği ayarlar
- [`isKillable`](isKillable.md): NPC öldürülebilir mi, söyler
- [`canGetBurned`](canGetBurned.md): Parametresiz çağrı yanabilir olup olmadığını söyler; `true` ya da `false` verilince bu ayarı değiştirir
- [`canFallDamage`](canFallDamage.md): Parametresiz çağrı düşme hasarı alıp almadığını söyler; `true` ya da `false` verilince bu ayarı değiştirir
- [`setXpValue`](setXpValue.md): Öldürülünce verdiği deneyimi ayarlar ve yeni değeri döndürür
- [`getXpValue`](getXpValue.md): Öldürülünce verdiği deneyimi döndürür
