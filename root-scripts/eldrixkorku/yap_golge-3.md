# eldrixkorku.js — yap_golge() (satır 1022)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](yap_golge-2.md) · [sonraki](yap_golge-4.md)

```javascript
                q = { x: a.ax, y: ty + a.dy, z: a.az, yer: a.yer };
            }
            else if (hareket === HR_YOKOL)
            {
                // Dünyada SABİT bir noktada, hedeften saklanmış (sırtı dönük) bekler.
                // Hedef ~3-4 adım yaklaşınca duman olup yok olur.
                if (a.ax === undefined)
                {
                    a.ax = tx + Math.cos(a.aci) * a.mes;
                    a.az = tz + Math.sin(a.aci) * a.mes;
                    a.d0 = a.mes;
                }

                var ex = tx - a.ax, ez = tz - a.az;
                var ed = Math.sqrt(ex * ex + ez * ez);

                if (sn > 0.4 && ed <= Math.max(1.5, a.d0 - YOKOL_ADIM))
                {
                    a.olu = true;

                    var yy = (zemin && a.yer) ? zeminY(dunya, a.ax, ty + a.dy, a.az) : ty + a.dy;

                    parcacikAt(hh, "largesmoke", a.ax, yy + 1, a.az, 30, 0.3, 0.8, 0.3, 0.03);

                    try { hh.playSound("entity.endermen.teleport", a.ax, yy, a.az, 1, 0.8); } catch (e3) {}

                    continue;
                }

                q = { x: a.ax, y: ty + a.dy, z: a.az, yer: a.yer };
            }
            else if (hareket === HR_ISINLANAN)
            {
                if (sn >= a.bt)
                {
                    a.bt = sn + 0.8 + Math.random() * 1.4;
                    a.aci = Math.random() * Math.PI * 2;
                    a.mes = sinirla(a.mes0 * (0.6 + Math.random() * 0.8), 2, 60);
                }

                q = aktorKonum(hh, a, 0, sn, HR_SABIT);
            }
            else
            {
                q = aktorKonum(hh, a, t, sn, hareket);
            }
```
