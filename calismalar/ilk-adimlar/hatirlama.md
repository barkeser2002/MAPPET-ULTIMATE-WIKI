# İlk adım A9: Hatırlama: state

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hatirlama-2.md)

**Süre:** 20 dk · **Önceki:** [A8](tekrar-ve-diziler.md) · **Sonraki:** [A10](esyaya-ve-olaya-baglama.md)

## Kutular unutur

`var` kutuları script bitince ya da sunucu kapanınca boşalır. "Bu oyuncu ödülünü aldı mı, kaç puanı var" gibi bilgiler için kalıcı bir defter gerekir. Mappet'te o defterin adı **state**'tir. Her oyuncunun ayrı bir defteri, bir de sunucunun ortak defteri vardır.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var puan = defter.getNumber("ders_puan");      // hiç yazılmadıysa 0

    puan = puan + 10;
    defter.setNumber("ders_puan", puan);

    p.send("§aPuanın: §f" + Math.floor(puan));
}
```

Birkaç kez çalıştır: puan artar. Oyundan çık, gir, yeniden çalıştır: kaldığı yerden devam eder.

## Dört temel çağrı

| Çağrı | İş |
| --- | --- |
| `defter.setNumber("ad", 5)`, `defter.getNumber("ad")` | Sayı yazar, okur. |
| `defter.setString("ad", "yazı")`, `defter.getString("ad")` | Yazı yazar, okur. |
| `defter.has("ad")` | Bu adla bir kayıt var mı? |
| `defter.reset("ad")` | Kaydı siler. |

Sayı okurken ondalıklı gelir (`10.0`); göstermeden önce `Math.floor` kullan. Tamamı: [state kopya kâğıdı](../../kopya-kagidi/state.md).
