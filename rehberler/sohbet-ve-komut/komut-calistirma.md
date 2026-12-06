# Rehber: Komut çalıştırma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](komut-calistirma-2.md)

Scriptten oyun komutu çalıştırmanın üç yolu var ve yetkileri farklıdır:

```javascript
var sonuc = c.executeCommand("/time set day");       // olay üzerinden: sunucu yetkisiyle
p.executeCommand("/me el salladı");                  // oyuncu üzerinden: oyuncunun kendi yetkisiyle
varlik.executeCommand("/say merhaba");               // varlık üzerinden: o varlık adına
```

- `c.executeCommand` her komutu çalıştırabilir ve sonucu sayı olarak döndürür. 0 komutun başarısız olduğunu gösterir.
- `p.executeCommand` komutu oyuncu yazmış gibi çalıştırır. Oyuncunun yetkisi yoksa (`/tellraw`, `/effect`, `/title` gibi komutlar yetki ister) sessizce başarısız olur. `atraindash.js` içindeki `player.executeCommand("/tellraw @s ...")` bu yüzden yetkisiz oyuncuda mesaj göstermez. Oyuncuya mesaj için `p.send`, komut için `c.executeCommand` kullan.

Sonucu sınama (`PolatKol.js`):

```javascript
var komut = "/mp event trigger " + p.getName() + " kapiAc";

if (c.executeCommand(komut) === 0)
{
    p.send("§c[HATA] Komut çalışmadı: §7" + komut);
    return;
}
```

Hedef verme: `c.executeCommand` ile çalışan komutta `@s` olay öznesini, `@p` ona en yakın oyuncuyu gösterir. Belirli bir oyuncu için adını yaz; birçok oyuncu için seçici kullan:

```javascript
c.executeCommand("/effect @a[r=10] minecraft:blindness 5 0 true");
c.executeCommand("/playsound minecraft:entity.wither.spawn master @a[r=40] ~ ~ ~ 2 0.6");
c.executeCommand("/particle hugeexplosion ~ ~1 ~ 0 0 0 0 1 force");
```

Seçiciyle tek komut, oyuncuları döngüyle gezip her birine ayrı çağrı yapmaktan daha az kod ve daha az yük demektir (`AbyssalGlitchDalga.js` efektlerini böyle dağıtır).
