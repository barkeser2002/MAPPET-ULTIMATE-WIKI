# Rehber: Süreli etki ve geri alma

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sureli-etki.md)

Köşe durumları:

- Oyuncu süre dolmadan çıkarsa geri alma ona uygulanmaz. `player_login` tetikleyicisinde işareti kontrol edip temizle ([`codemandeath.js`](../../root-scripts/codemandeath/index.md) hapis süresini girişte sürdürür).
- Aynı güç süre dolmadan ikinci kez kullanılırsa iki bitiş zamanlanır ve ilki etkiyi erken kaldırır. Bitiş zamanını state'e yaz ve `coz` içinde "süre gerçekten doldu mu" diye bak, ya da [jeton](ac-kapa.md) kullan.
- Sunucu yeniden başlarsa zamanlanmış çağrılar kaybolur. Kalıcı etkiler (kilit, oyun modu) için sunucu açılışında çalışan bir temizlik scripti bulundur.

Kaynak scriptler: `sylox.js`, `lsloospine.js`, [`spectator-auto20s.js`](../../scripts/spectator-auto20s/index.md), `GravitonCrush.js`, `thevoidalan.js`
