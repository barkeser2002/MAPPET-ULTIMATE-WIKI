# Script'ten HTTP (c.httpGet, c.httpPost)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](http-2.md) · [sonraki](http-4.md)

```js
function main(c)
{
    c.httpGet("https://api.example.com/motd", function (response, c)
    {
        if (response.isOk())
        {
            c.send(response.getBody());
        }
        else
        {
            c.send("Hata: " + (response.getError() || response.getStatus()));
        }
    });
}
```

```js
function main(c)
{
    var body = JSON.stringify({content: c.getSubject().getName() + " görevi bitirdi"});

    c.httpPost("https://hooks.example.com/quest", body, "application/json", function (response, c)
    {
        if (!response.isOk())
        {
            c.send("Gönderilemedi: " + (response.getError() || response.getStatus()));
        }
    });
}
```

## Ayarlar ve komutlar

Ayarlar `Mappet.java` içinde tanımlı; McLib ayar ekranında `scripts` kategorisi altındadır. Sunucu tarafı ayarlarıdır.

| Yol (kategori.anahtar) | Tür | Varsayılan | Aralık | Açıklama |
|---|---|---|---|---|
| `scripts.http_allowed_hosts` | metin (String) | `""` (boş = kapalı) | — | İzinli alan adları, virgülle ayrılmış. `api.example.com` tam eşleşir; `*.example.com` alt alan adlarına izin verir, `example.com`un kendisine vermez. |
| `scripts.http_max_kb` | tam sayı (int) | `1024` | 1–16384 | En büyük cevap ve en büyük gönderilen gövde (KB). |
| `scripts.http_timeout_seconds` | tam sayı (int) | `10` | 1–60 | Bağlantı ve cevabın tamamı için süre sınırı (saniye). |

Komut yok.
