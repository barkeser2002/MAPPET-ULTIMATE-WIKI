# Sesi atlatma, duraklatma ve konumunu okuma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ses-konum-2.md)

**Mappet 1.3.19 ve üstü.** Çalan bir Mappet sesi (`playAudio`, `playStaticAudio`) istenen saniyeye atlatılabilir, duraklatılıp sürdürülebilir; konumu ve uzunluğu okunabilir. Sesi başlatma: [Script ile ses çalma](ses-calma.md). Seviye, perde ve kısma: [Çalan sesi script ile kontrol](ses-kontrol.md).

Metotların hepsi `IScriptWorld` üzerindedir (`c.getWorld()`) ve sesin tutamağını ister. Süreler **milisaniyedir**: 1000 = 1 saniye. Oyunda denenmedi, Mappet kaynak kodundan yazıldı.

## Metotlar

| Metot | Ne yapar | Dönüş |
|---|---|---|
| `seekAudio(tutamak, ms)` | Sesi başından `ms` sonrasına atlatır | Tutamak bilinirse `true`; `ms` eksi ise `false` |
| `pauseAudio(tutamak)` | Duraklatır, konumu korur | Tutamak bilinirse `true` |
| `resumeAudio(tutamak)` | Kaldığı yerden sürdürür | Tutamak bilinirse `true` |
| `isAudioPaused(tutamak)` | Duraklatılmış mı | `true` / `false` |
| `getAudioPosition(tutamak)` | Şu anki konum, ms | Tutamak bilinmiyorsa −1 |
| `getAudioDuration(tutamak)` | Sesin uzunluğu, ms | Ses henüz başlamadıysa ya da tutamak bilinmiyorsa −1 |

- Atlatma bütün dinleyicilerde aynıdır; menzile sonradan giren oyuncu da o andaki konumdan başlar.
- Döngüdeki ses uzunluğunu aşan değerde başa sarar. Tek seferlik ses sona atlatılırsa biter.
- Ses henüz başlamadıysa (dosyası hazırlanıyor) `seekAudio` başlangıç noktasını belirler.
- Duraklatılmış ses kendiliğinden bitmez ve duraklatılmışken atlatılırsa duraklatılmış kalır.
