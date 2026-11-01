# keyroom.js — handler() (satır 79)

[← keyroom.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                    c.getSubject().closeUI();
                    return;
                }

                panelCiz(uiContext, "", "Yanlis! " + (3 - yanlis) + " hak kaldi", 0xffff4444);
            }
            return;
        }

        // SIL butonu
        if (my >= 270 && my <= 298 && mx >= 110 && mx <= 180)
        {
            if (girilen.length > 0)
                girilen = girilen.substring(0, girilen.length - 1);
            states.setString("girilen", girilen);
            panelCiz(uiContext, girilen, "", 0xffffffff);
            return;
        }

        // rakam tuşu
        if (tiklananTus !== "" && tiklananTus !== "*" && tiklananTus !== "#")
        {
            if (girilen.length < 8)
                girilen += tiklananTus;
            states.setString("girilen", girilen);
            panelCiz(uiContext, girilen, "", 0xffffffff);
        }
    }
}
```
