# Kopya kâğıdı: Athena UI (3)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](athena-ui-2.md)

Renk adları: `accent`, `hi`, `text`, `dim`, `green`, `red`, `amber`, `white`, `black`, `panel`. Athena'nın kendi teması kullanılır ve launcher'daki temayı izler.

## Güncelleme (ctx)

| Çağrı | Ne yapar |
|---|---|
| `ui.text(id, yazı)` | Label, text, button ya da link yazısını değiştirir |
| `ui.value(id, sayı)` | Kaydırıcı değeri; tuşu yakar (0'dan büyük) ya da söndürür |
| `ui.color(id, renk)` | Öğenin rengini değiştirir |
| `ui.close()` | Ekranı kapatır |
| `ui.getLast()` | Son olayı gönderen kimlik; kapanışta boş |
| `ui.getKind()` | `button`, `slider`, `link`, `close` |
| `ui.getValue()` | Son kaydırıcı değeri |
| `ui.getId()`, `ui.isClosed()` | Ekran kimliği; ekran kapalıysa `isClosed()` true |

## Tuş adları

- İkon olarak çizilen adlar: `up`/`yukari`, `down`/`asagi`, `left`/`sol`, `right`/`sag`, `shift`, `ctrl`, `alt`, `enter`, `backspace`, `esc`, `tab`, `space`/`bosluk`, `win`.
- Simgelerle de verilir: `↑ ↓ ← → ⇧ ⌃ ⌥ ↵ ⏎ ⌫ ⎋ ⇥ ␣ ⌘`, ya da `"U+21E7"` biçiminde.
- Tek karakter ya da en çok 8 karakterlik kısa etiket yazı olarak çizilir: `W`, `F1`, `Num5`.

## Karakter eşlemesi

Oyunun yazı tipi Latin ve Latin Genişletilmiş harfleri çizer. Çizilemeyenler otomatik çevrilir:

- `Ↄ` → `C`, `“ ”` → `"`, `— –` → `-`, `…` → `...`, `★` → `*`, `✓` → `+`.
- Tam genişlik ve daire içi harfler sadeleşir: `Ａ` → `A`, `①` → `1`.
- Karşılığı olmayan karakter (Çince, emoji) `?` olur.
- Kendi eşlemen: `ui.glyph("U+2183", "C")`. Karşılık en çok 8 karakter.
- `§` renk kodları bu tuvalde temizlenir; renk `color(...)` ile verilir.
