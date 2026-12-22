# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](ses-calma-4.md) · [sonraki](ses-calma-6.md)

| Değer | Varsayılan | Aralık | Nerede |
|---|---|---|---|
| Mesafe (`distance`) | 48 blok | >0; üst sınır 100000; geçersiz değer 48 | `ServerAudioPlayer.clampDistance`, `ServerAudioPlayer.DEFAULT_DISTANCE` |
| Duyma payı | 16 blok | menzile eklenir | `AudioPlays.HEAR_MARGIN` |
| Döngü (`loop`) | false | true/false | parametre |
| Ses seviyesi (`volume`) | 1 | belgede 0 ile 1 | parametre |
| Perde (`pitch`) | 1 | belgede 0.5 ile 2 | parametre |
| Aynı anda çalan sayısı | en fazla 256 | `AudioPlays.MAX_PLAYS` | sınır dolunca yeni çalma başlamaz, `null` döner |
| Aynı ses için bekleyen | en fazla 8 | `AudioPlays.MAX_PENDING_PER_SOUND` | fazlası eski bekleyenlerden düşer |
| Hazır olmayan ses bekleme süresi | 15 dakika | `AudioPlays.PENDING_MILLIS` | süre dolunca bırakılır |
| Tek seferlik ses bitiş sonrası | 2 saniye | `AudioPlays.END_GRACE_MILLIS` | sonra kayıttan silinir |
