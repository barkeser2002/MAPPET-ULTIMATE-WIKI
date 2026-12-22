# Yeni sürüm: Scriptte ses: playAudio ve hata kontrolü

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](script-ses.md)

## İmzalar

| Çağrı | Ne yapar |
|---|---|
| `w.playAudio(ses, x, y, z[, menzil[, döngü[, seviye, perde]]])` | Konumlu çalar; menzil varsayılanı 48 blok |
| `varlik.playAudio(ses[, menzil[, döngü[, seviye, perde]]])` | Varlığa bağlı çalar, onunla birlikte hareket eder |
| `p.playStaticAudio(ses[, döngü[, seviye, perde]])` | Yalnızca o oyuncuya, uzaklıkla azalmadan |
| `w.stopAudio(h)`, `w.stopAllAudio()` | Durdurur |
| `w.setAudioVolume(h, v)`, `w.setAudioPitch(h, perde)`, `w.fadeAudio(h, v, tik)` | Çalan sesi değiştirir |
| `w.seekAudio(h, ms)`, `w.pauseAudio(h)`, `w.resumeAudio(h)`, `w.getAudioPosition(h)` | Atlatır, duraklatır, sürdürür, konumu okur (v1.3.19 ve üstü); ayrıntı: [ses konumu](../yenilikler/script/ses-konum.md) |

## Bir sorun mu var? Sebebini gör

```javascript
var hata = mappet.getAudioError("kapi_sesi");

if (hata != null) mappet.getLogger().warning("Ses hatası: " + hata);
```

Örnek hata metni: `HTTP_ERROR: HTTP 403`. Ses hazırsa, hâlâ hazırlanıyorsa ya da hiç istenmediyse `null` döner. Bir sesin URL'den gelmesi bekleniyorsa ve çalmıyorsa önce bu fonksiyonu çağır.

Bir sunucuda aynı anda en fazla 256 ses çalabilir (başlamayı bekleyenler de sayılır). Henüz hazır olmayan bir ses için en fazla 8 çalma bekler; dokuzuncusu gelince en eski bekleyen bırakılır. Sınır aşılınca dakikada en çok bir uyarı satırı loglanır: `[Mappet-Audio] too many sounds are playing (256)`.
