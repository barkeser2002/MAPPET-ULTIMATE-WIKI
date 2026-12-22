# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](index-2.md) · [sonraki](index-4.md)

## Oyun kipi, hız ve uçuş

- [`getGameMode`](getGameMode.md): Oyun kipini sayı olarak döndürür: 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici
- [`setGameMode`](setGameMode.md): Oyun kipini değiştirir: 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici
- [`isFlying`](isFlying.md): Oyuncu şu anda uçuyor mu, söyler
- [`setFlyingEnabled`](setFlyingEnabled.md): Hayatta kalma kipinde de çift zıplamayla uçmaya izin verir ya da izni kaldırır
- [`getWalkSpeed`](getWalkSpeed.md): Yürüme hızını döndürür; olağan değer 0.1'dir
- [`setWalkSpeed`](setWalkSpeed.md): Yürüme hızını değiştirir; olağan değer 0.1'dir
- [`resetWalkSpeed`](resetWalkSpeed.md): Yürüme hızını olağan değerine (0.1) döndürür
- [`getFlySpeed`](getFlySpeed.md): Uçuş hızını döndürür; olağan değer 0.05'tir
- [`setFlySpeed`](setFlySpeed.md): Uçuş hızını değiştirir; olağan değer 0.05'tir
- [`resetFlySpeed`](resetFlySpeed.md): Uçuş hızını olağan değerine (0.05) döndürür
