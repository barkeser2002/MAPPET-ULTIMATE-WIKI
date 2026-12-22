# IScriptHttpResponse

[← Mappet API](../index.md) · [← Master](../../wiki.md)

`c.httpGet` ve `c.httpPost` isteğinin cevabı.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: geri çağırma fonksiyonunun ilk parametresi: `function (response, c) { ... }`
- Ayrıca bak: [Yeni sürüm: HTTP istekleri](../../yenilikler/script/http.md)

## Sonuç

- [`isOk`](isOk.md): Sunucu 2xx koduyla cevap verdi mi, söyler
- [`getStatus`](getStatus.md): HTTP durum kodunu döndürür (200, 404)
- [`getError`](getError.md): Cevap alınamadıysa nedenini döndürür: bağlanamadı, süre doldu, gövde çok büyük

## İçerik

- [`getBody`](getBody.md): Cevabın gövdesini UTF-8 metin olarak döndürür; yoksa boş metin
- [`getHeader`](getHeader.md): Cevap başlığını döndürür; ad büyük küçük harfe duyarsızdır
- [`getUrl`](getUrl.md): İstenen adresi döndürür
