# Yeni sürüm: Scriptte ses: playAudio ve hata kontrolü

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](script-ses-2.md)

Ses çalmak için script API'si şu hale geldi. Dosya adı yerine kimliği yazabilirsin; `upload:` ön ekini de kullanabilirsin (`"upload:kapi_sesi"` her zaman Yüklemeler'deki sestir). `http://` ya da `https://` ile başlayan bir mp3, ogg ya da wav adresi de olur.

```javascript
function main(c)
{
    var p = c.getSubject();
    var w = c.getWorld();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();

    // Dünyada konumlu: x, y, z, menzil (blok), döngü, ses seviyesi (0-1), perde (0.5-2)
    var h = w.playAudio("kapi_sesi", pos.x, pos.y, pos.z, 32, true, 0.5, 1.0);

    // Oyuncuya özel, sabit (konumsuz) çalma
    var m = p.playStaticAudio("boss_muzigi", true, 0.8, 1.0);

    // Ses seviyesini ve süreyi değiştir
    w.setAudioVolume(h, 0.2);
    w.fadeAudio(m, 0.0, 60);   // 60 tikte söndür; 0'a inen ses durur
}
```

Her çağrı bir çalma kimliği döndürür; ses yüklenemezse ya da sınır doluysa `null` döner.
