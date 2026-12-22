# HasarAlmamaPolat.js — mermidenKac() (satır 398)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](mermidenKac.md)

```javascript
            if (MERMI_EFEKT)
            {
                kacisEfekti(world, pp.x, pp.y, pp.z);
            }

            p.setPosition(x, pp.y, z);

            if (MERMI_EFEKT)
            {
                kacisEfekti(world, x, pp.y, z);
            }

            st.setNumber(K_MERMI_SON, simdi);

            if (KORUMA_MERMI)
            {
                korumaVer(p);
            }
            st.setNumber(K_MERMI_YON, ilkYon > 0 ? -1 : 1); // bir sonraki ortadan gelen mermide diğer tarafa kaç

            if (DEBUG)
            {
                p.send("§8[arka] mermiden yana kaçıldı");
            }

            return true;
        }
    }

    if (DEBUG)
    {
        p.send("§8[arka] mermi geliyor ama kaçacak boş yer yok");
    }

    return false;
}
```
