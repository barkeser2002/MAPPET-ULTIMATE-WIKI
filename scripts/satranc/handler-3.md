# satranc.js — handler() (satır 411)

[← satranc.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](handler-2.md)

```javascript
                    states.setString("tahta", tahtaToString(tahta));
                }

                var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                var matMi = sahMatMi(tahta, "B", -1);

                if (matMi)
                {
                    if (sahTehdit(tahta, "B"))
                    {
                        states.setString("durum", "mat");
                        tahtaCiz(uiContext, tahta, -1, [], "B");
                        statusCiz(uiContext, "B", "mat");
                    }
                    else
                    {
                        states.setString("durum", "pat");
                        tahtaCiz(uiContext, tahta, -1, [], "");
                        statusCiz(uiContext, "B", "pat");
                    }
                    return;
                }

                tahtaCiz(uiContext, tahta, -1, [], sahRenk);
                statusCiz(uiContext, "B", "oyun");
            }
            else
            {
                if (tahta[tikPos] !== "" && tahta[tikPos].charAt(0) === "B")
                {
                    states.setString("secili", "" + tikPos);
                    var hamleler = gecerliHamleler(tahta, tikPos, enPasant);
                    var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                    tahtaCiz(uiContext, tahta, tikPos, hamleler, sahRenk);
                }
                else
                {
                    states.setString("secili", "-1");
                    var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                    tahtaCiz(uiContext, tahta, -1, [], sahRenk);
                }
            }
        }
    }
}
```
