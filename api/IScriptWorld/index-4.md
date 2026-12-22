# IScriptWorld

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](index-3.md)

## Yeni sürüm: ses dosyası çalma

- [`playAudio`](playAudio.md): Ses dosyasını dünyada sabit bir noktadan çalar
- [`stopAudio`](stopAudio.md): `playAudio` ile başlatılan sesi durdurur
- [`stopAllAudio`](stopAllAudio.md): Mappet üzerinden başlatılmış bütün ses dosyalarını durdurur
- [`setAudioVolume`](setAudioVolume.md): Çalan sesin düzeyini hemen değiştirir (0-1)
- [`setAudioPitch`](setAudioPitch.md): Çalan sesin perdesini hemen değiştirir (0.5-2)
- [`fadeAudio`](fadeAudio.md): Sesin düzeyini `ticks` tick içinde yumuşakça hedefe götürür
- [`seekAudio`](seekAudio.md): Sesi başından `millis` milisaniye sonrasına atlatır (1000 = 1 saniye)
- [`pauseAudio`](pauseAudio.md): Çalan sesi duraklatır ve konumunu korur; duraklatılmış ses kendiliğinden bitmez
- [`resumeAudio`](resumeAudio.md): Duraklatılmış sesi kaldığı yerden sürdürür
- [`isAudioPaused`](isAudioPaused.md): Ses duraklatılmış mı, söyler
- [`getAudioPosition`](getAudioPosition.md): Sesin şu anki konumunu milisaniye olarak döndürür; tutamak bilinmiyorsa -1
- [`getAudioDuration`](getAudioDuration.md): Sesin uzunluğunu milisaniye olarak döndürür
- [`isVoiceChatAvailable`](isVoiceChatAvailable.md): Kullanımdan kaldırılmıştır; yeni sürümde her zaman `true` döner
