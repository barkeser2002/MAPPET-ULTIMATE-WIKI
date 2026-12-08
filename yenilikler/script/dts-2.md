# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](dts.md) · [sonraki](dts-3.md)

1. **Kaynak: `docs.json`.** Komut `/assets/mappet/docs.json` dosyasını jar içinden okur ve `JsonParser` ile ayrıştırır.
2. **Dönüştürme: `DtsWriter.write(JsonObject docs)`.** Saf bir fonksiyondur: JSON'u alır, TypeScript metnini döndürür. Dosyaya yazmaz.

`docs.json` yapısı (kısaca):

- `classes`: her sınıf için `name`, `doc`, `interfaces` (üst arayüzler), `methods`. Her metotta `name`, `doc`, `arguments` (`name`, `type`) ve `returns` (`type`) bulunur.
- `packages`: paket bilgisi.

Çıktının sırası:

1. Başlık yorumu ("generated from docs.json. Do not edit").
2. `declare const mappet: IScriptFactory;`
3. `declare function require(name: string): any;`: başka bir `.js` script'i modül olarak alır (`scripts.allow_require`).
4. `Vector2d`, `Vector3d`, `Vector4d` arayüzleri (sabit eklenir).
5. Her belgelenmiş sınıf için bir `interface`.

Sınıf ve metot kuralları:

- Her sınıf `interface <Basit ad>` olur. Paket adı atılır: `mchorse.mappet.api.scripts.user.IScriptEvent` → `IScriptEvent`.
- `extends` yalnızca üst arayüz de belgelerdeki sınıflar arasındaysa yazılır (ör. `IScriptPlayer extends IScriptEntity`).
- Metot dönüşü yoksa `void`.
- Argüman adı JavaScript'te ayrılmış bir kelimeyse başına `_` eklenir (ör. `_function`).
- `doc` metni `/** ... */` yorumuna çevrilir. Metindeki `*/` dizisi `*\/` olur, böylece yorum erken kapanmaz.

Tip eşlemesi (`DtsWriter.TYPES`):
