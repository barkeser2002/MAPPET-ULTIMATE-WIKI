# ezoickalkan.js — kalkanLoop() (satır 55)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kalkanLoop.md)

```javascript
                e.setMotion((dx/dist)*f, (dy/dist)*f + 0.5, (dz/dist)*f);
            }
        } else {
            if (dist < R) {
                var f2 = CONFIG.kalkan_itme_gucu;
                e.setMotion((dx/dist)*f2, 0.5, (dz/dist)*f2);
            }
        }
    }

    c.scheduleScript(1, kalkanLoop);
}
```
