# IScriptEvent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](index.md)

## Mesaj ve komut

- [`send`](send.md): Mesajı sunucudaki **bütün** oyunculara gönderir
- [`executeCommand`](executeCommand.md): Komutu olayın bağlamında çalıştırır ve başarılı olan komut sayısını döndürür: 0 hata, 1 başarı, 2 ve üstü seçiciyle birden çok hedef
- [`executeFunction`](executeFunction.md): Mappet panelinde düğümlerle kurulmuş bir fonksiyonu (Functions) çalıştırır ve döndürdüğü değeri verir (yeni sürüm)

## Yeni sürüm: depolama ve HTTP

- [`getStorage`](getStorage.md): Bu scripte ait kalıcı depoyu döndürür
- [`httpGet`](httpGet.md): Bir `https://` adresine GET isteği atar; cevap gelince `callback(response, c)` çağrılır
- [`httpPost`](httpPost.md): Bir `https://` adresine gövdeli POST isteği atar
