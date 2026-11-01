# ladyitem.js — handler() (satır 60)

[← ladyitem.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](handler.md) · [sonraki](handler-3.md)

```javascript
                        for (var i = 0; i < 36; i++)
                        {
                            var c2 = i % 9;
                            var r = Math.floor(i / 9);
                            var x = 10 + c2 * 36;
                            var y = 34 + r * 36;

                            if (i === slot)
                                panel.rect(x, y, 32, 32, 0xff5aa9ff);
                            else
                                panel.rect(x, y, 32, 32, 0xff2a2a3a);

                            panel.rect(x + 1, y + 1, 30, 30, 0xff1a1a24);

                            var it = inv.getStack(i);
                            if (it && !it.isEmpty())
                            {
                                var isim = it.getItem().getId().split(":")[1];
                                if (isim.length > 5) isim = isim.substring(0, 5);
                                panel.text(isim, x + 16, y + 8, 0xffffffff, 0.5, 0.0);
                                panel.text("x" + it.getCount(), x + 16, y + 18, 0xffffcc00, 0.5, 0.0);
                            }
                        }

                        panel.rect(10, 170, 320, 1, 0xff3a3a4a);
                        var secIsim = item.getItem().getId().split(":")[1];
                        panel.text("Secili: " + secIsim + " x" + item.getCount(), 170, 178, 0xff44ff88, 0.5, 0.0);
                    }
                }
            }
        }
        return;
    }

    if (last === "al")
    {
        var slot = parseInt(states.getString("secili_slot"));
        if (slot < 0) return;

        var hedefAdi = states.getString("hedef_oyuncu");
```
