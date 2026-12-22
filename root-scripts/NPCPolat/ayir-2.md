# NPCPolat.js — ayir() (satır 650)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ayir.md)

```javascript
                    var w = (SEP_MESAFE - d) / SEP_MESAFE;

                    fx += dx / d * w;
                    fz += dz / d * w;
                }
            }
        }

        if (fx !== 0 || fz !== 0)
        {
            it(bots[i], fx * SEP_KUVVET, fz * SEP_KUVVET);
        }
    }
}
```
