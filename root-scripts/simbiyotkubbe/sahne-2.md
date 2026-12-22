# simbiyotkubbe.js — sahne() (satır 933)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sahne.md)

```javascript
                pen.rect(cx + Math.round(Math.cos(a2) * (rr + 4)), cy + Math.round(Math.sin(a2) * (rr + 4)), 2, 2, 0xc4b5fd, 0xd0);
            }
        }
    }

    // tavandan damlayan simbiyot
    var kalin = Math.round(8 + 38 * kapsama);

    pen.rect(x0, y0, w, Math.round(kalin * kapsama), 0x05020a, Math.round(0xff * Math.min(1, kapsama * 1.3)));

    if (kapsama > 0.05)
    {
        for (var xx = 4; xx < w - 4; xx += 7)
        {
            var uz = Math.round((12 + Math.abs(Math.sin(xx * 0.31)) * 34 + ((xx * 13) % 17)) * kapsama);

            pen.rect(x0 + xx, y0 + Math.round(kalin * kapsama) - 2, 4, uz, 0x05020a);
            pen.rect(x0 + xx, y0 + Math.round(kalin * kapsama) - 2, 1, uz, 0x8b5cf6, 0x70);
            pen.circle(x0 + xx + 2, y0 + Math.round(kalin * kapsama) + uz - 1, 3, 0x05020a);
        }
    }

    // ufuk silueti
    for (i = 0; i < w; i += 3)
    {
        var th = 10 + Math.round(Math.abs(Math.sin(i * 0.09)) * 12 + Math.abs(Math.sin(i * 0.23)) * 6);

        pen.rect(x0 + i, y0 + h - th, 3, th, mixc(0x1c3a1a, 0x07040d, gece));
    }

    // so\u011fuk: kar taneleri
    if (kapsama > 0.8)
    {
        for (k = 0; k < 18; k++) pen.rect(x0 + ((k * 47 + 11) % (w - 3)), y0 + Math.floor(h * 0.3) + ((k * 29) % Math.floor(h * 0.6)), 2, 2, 0xdff4ff, 0xb0);
    }
}
```
