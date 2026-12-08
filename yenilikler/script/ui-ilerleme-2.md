# İlerleme çubuğu (progress bar) bileşeni

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](ui-ilerleme.md) · [sonraki](ui-ilerleme-3.md)

### `barColor(int color)` — `UIProgressComponent`

- Dolu kısmın rengi, hex. `0xRRGGBB` yazılırsa alfa otomatik tam opak olur (`UIProgressMath.opaque`). Varsayılan: oyuncunun McLib ana rengi.
- Dönüş: `UIProgressComponent`.

```js
bar.barColor(0x44cc44);
```

### `trackColor(int color)` — `UIProgressComponent`

- Boş kısmın rengi, hex. Varsayılan `0x88000000` (yarı saydam siyah). Boş kısım hiç çizilmesin istenirse `hasBackground(false)` kullanılır.
- Dönüş: `UIProgressComponent`.

```js
bar.trackColor(0x333333);
```

### `vertical(boolean vertical)` — `UIProgressComponent`

- `true`: dolum alttan yukarı doğru. Varsayılan `false` (soldan sağa).
- Dönüş: `UIProgressComponent`.

```js
ui.progress(0.5).vertical(true).wh(12, 80);
```

### `smooth(boolean smooth)` — `UIProgressComponent`

- `true` (varsayılan): yeni değere kayarak gider. `false`: anında atlar.
- Dönüş: `UIProgressComponent`.

```js
uiContext.get("bar").smooth(false).value(0);
```

### `label(String label)` — `UILabelBaseComponent` (progress bu sınıftan türer)

- Çubuğun ortasında gösterilen metin. Boş metin çizilmez.
- Dönüş: `UILabelBaseComponent`.

```js
bar.label("%25");
```

### `color(int color)` / `color(int color, boolean shadow)` — `UILabelBaseComponent`

- Etiketin metin rengi (hex). Varsayılan gölge açık. `color(0x000000, false)` gölgesiz siyah.
- Dönüş: `UILabelBaseComponent`.

### `textShadow(boolean shadow)` / `resetColor()` — `UILabelBaseComponent`

- `textShadow`: etiket gölgesini açıp kapatır.
- `resetColor()`: metin rengini ve gölgeyi varsayılana (renk yok, gölge açık) döndürür.
