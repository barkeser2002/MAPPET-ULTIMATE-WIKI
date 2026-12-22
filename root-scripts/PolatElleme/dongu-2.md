# PolatElleme.js — dongu() (satır 124)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dongu.md)

```javascript
                    // Yeni durumu "bilinen" olarak kaydet (tekrar tekrar uygulamasın)
                    var yeni = o.getMorph();

                    c.setValue("sonMorph", yeni ? String(mappet.toNBT(yeni).stringify()) : tam);
                }
                else
                {
                    c.setValue("sonMorph", tam);
                }

                duzelt = CAN_DUZELT_TICK;
            }
        }

        // Morph değişince can sıfırlanabilir: birkaç tick boyunca eski canı geri yaz
        if (duzelt > 0)
        {
            canYaz(o, can);
            duzelt -= KONTROL_TICK;
        }
        else
        {
            c.setValue("can", canOku(o));
        }

        c.setValue("duzelt", duzelt);
        c.scheduleScript("dongu", KONTROL_TICK);
    }
    catch (err) { hata(c, "dongu", err); }
}
```
