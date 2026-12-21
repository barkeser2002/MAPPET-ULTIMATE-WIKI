# Rehber: Athena UI kavramları

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kavramlar-2.md)

- `mappet.createUI` Mappet'in kendi menüsüdür. `mappet.createAthenaUI` ise AthenaRP istemcisinin çizdiği tuvaldir. İkisi ayrıdır; aynı anda ikisi de açık olabilir ama önerilmez.
- Tuval tasarım biriminde kurulur. Varsayılan 320 x 240'tır; en küçük 120 x 80, en büyük 640 x 480 olabilir. Ekrana orantılı sığdırılır.
- `rx`, `ry` ve `anchor` yoktur. Koordinatlar tuvalin sol üstüne göredir: `button("ok", "Tamam", 110, 100, 100, 18)` düğmeyi tuvalin (110, 100) noktasına koyar.
- `openAthenaUI` yeni ekranı açar ve açık olanın yerini alır. Ekran oyuncu ya da script tarafından kapatılınca `isClosed()` true olur.
