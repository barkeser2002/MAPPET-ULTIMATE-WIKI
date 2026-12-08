# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](dts-2.md) · [sonraki](dts-4.md)

| Java | TypeScript |
|---|---|
| `int`, `long`, `short`, `byte`, `float`, `double`, `char` ve kutulu karşılıkları, `java.lang.Number` | `number` |
| `boolean`, `java.lang.Boolean` | `boolean` |
| `java.lang.String` | `string` |
| `void` | `void` |
| `java.lang.Object` | `any` |
| `java.util.List`, `java.util.Set`, `java.util.Collection` | `any[]` |
| `java.util.Map` | `Record<string, any>` |
| `java.util.function.Consumer` | `(value: any) => void` |
| `javax.vecmath.Vector2d/3d/4d` | `Vector2d/3d/4d` (yukarıdaki arayüzler) |
| Belgelerde tanımlı bir sınıf | Basit adıyla arayüz adı (ör. `IScriptWorld`) |
| Diğer her tip (Minecraft sınıfları dahil) | `any` |

Generic kısım (`<...>`) atılır: ham tip alınır. Dizi (`X[]`) için eleman tipi çevrilip sonuna `[]` eklenir; eleman bileşik bir tipse (boşluk içeriyorsa) parantez içine alınır.

## Script API

Üretilen tanımda öne çıkan tipler (`docs.json`'dan):

### `getSubject()`, `getPlayer()`, `getWorld()`, `getServer()` — `IScriptEvent`

`main(c)` fonksiyonuna gelen `c` nesnesi `IScriptEvent` tipindedir. Bu dört metot `docs.json` içinde bulunur. Dönüş tipleri, tanım dosyasında ilgili arayüzlere göre yazılır (ör. `getWorld(): IScriptWorld`).

```js
/// <reference path="mappet.d.ts" />

function main(c) {
    var player = c.getPlayer();   // IScriptPlayer ya da null olabilir
    var world = c.getWorld();     // IScriptWorld
    // ...
}
```

Not: Script'lerin `c` değişkeni doğrudan `IScriptEvent` olarak tanımlanmaz. Editörün tipleri görebilmesi için dosya JavaScript olarak kontrol edilmelidir (bkz. "VS Code'da kullanım").

## VS Code'da kullanım

Repoda bir `jsconfig.json` ya da `tsconfig.json` örneği yoktur. Aşağıdakiler öneridir ve kodda doğrulanmamıştır.
