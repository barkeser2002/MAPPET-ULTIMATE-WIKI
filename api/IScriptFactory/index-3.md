# IScriptFactory

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](index-2.md) · [sonraki](index-4.md)

## Vektör, matris ve kutu

- [`vector`](vector.md): `ScriptVector` (x, y, z) oluşturur; konum ve yön hesapları için toplama, çarpma, uzunluk yöntemleri vardır
- [`vector2`](vector2.md): İki bileşenli `Vector2d` oluşturur ya da kopyalar
- [`vector3`](vector3.md): Üç bileşenli `Vector3d` oluşturur ya da kopyalar
- [`vector4`](vector4.md): Dört bileşenli `Vector4d` oluşturur ya da kopyalar. 4x4 matrisle dönüşüm yaparken kullanılır (konum için `w` 1 olmalı)
- [`matrix3`](matrix3.md): Birim 3x3 matris oluşturur ya da verilen matrisi kopyalar
- [`matrix4`](matrix4.md): Birim 4x4 matris oluşturur ya da verilen matrisi kopyalar
- [`box`](box.md): İki köşeden kutu (ScriptBox) oluşturur
- [`isPointInBounds`](isPointInBounds.md): Noktanın iki köşe arasındaki alanda olup olmadığını söyler

## Yeni sürüm: event ve fonksiyon kurucuları

- [`createEventBuilder`](createEventBuilder.md): Eventi adım adım kuran nesneyi döndürür
- [`createFunctionBuilder`](createFunctionBuilder.md): Paneldeki görsel fonksiyonları kuran nesneyi döndürür

## Yeni sürüm: ses hazırlama

- [`loadAudio`](loadAudio.md): Sesi çalmadan önce sunucuda hazırlatır ve hemen döner
- [`isAudioReady`](isAudioReady.md): Sesin sunucuda hazır olup olmadığını söyler
- [`getAudioError`](getAudioError.md): Sesin neden hazırlanamadığını metin olarak döndürür; sorun yoksa ya da ses hâlâ hazırlanıyorsa `null`
