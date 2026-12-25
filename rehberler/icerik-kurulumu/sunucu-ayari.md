# Rehber: Sunucu ayarını scriptle kur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](sunucu-ayari-2.md)

**Sunucu ayarları** panelindeki tetiklere scriptle adım ekleyebilirsin: oyuncu girince script çalıştır, ölünce state artır, blok kırılınca event başlat. Kurulum scripti her açılışta çalışabilir, adımlar çoğalmaz.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## En kısa kurulum

Dosyayı `selam` adıyla kaydet ve `main` fonksiyonunu bir kez çalıştır. Sonraki girişlerde `giris` çalışır.

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_login").addScript({
        key: "selam",
        script: "selam",
        "function": "giris",
        data: {altin: 10}
    });
}

function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.getStates().add("altin", c.getValue("altin"));
    p.send("§aHoş geldin, " + p.getName() + ". Giriş hediyen: " + c.getValue("altin") + " altın");
}
```

- `getTrigger(ad)` tetiği verir. Panelde görünen Türkçe ad değil, `player_login` gibi kısa ad yazılır. Hepsi [tetikleyiciler kopya kâğıdında](../../kopya-kagidi/tetikleyiciler.md); yanlış ad hata verir.
- `script` önceden var olmalıdır. `"function"` yazılmazsa `main` çalışır; yanlış fonksiyon adı eklerken değil, tetik gelince hata verir. `function` JavaScript'in ayrılmış kelimesi olduğu için bu anahtarı tırnak içinde yaz.
- `data` içindeki değerler scriptte `c.getValue("ad")` ile okunur; sayı, metin ya da doğru/yanlış olabilir.
