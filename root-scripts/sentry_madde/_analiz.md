# sentry_madde.js — analiz

[← sentry_madde.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Bakış yönünde çeyrek blokluk adımlarla ilk dolu blok bulunur; kimliği ve meta değeri state'e yazılır. Bırakırken hedef bloğun önündeki boş yere, hedef yoksa 6 blok ileriye konur.

## Giriş noktaları
- [main()](main.md): bloğu alır ya da bırakır.

## Dikkat
- Tabaka taşı (bedrock) alınamaz.
- Sandık gibi blokların içindekiler taşınmaz; blok boş olarak geri konur.

## İlgili rehberler
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
- [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [Blok alma ve başka yere koyma](../../rehberler/bloklar/blok-tasima.md)
