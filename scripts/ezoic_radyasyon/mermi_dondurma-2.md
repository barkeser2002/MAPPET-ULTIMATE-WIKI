# ezoic_radyasyon.js — mermi_dondurma() (satır 285)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](mermi_dondurma.md)

```javascript
                            data.setByte("NoGravity", 1);
                            e.setFullData(data);
                            e.setMotion(0, 0, 0);
                            c.getWorld().spawnParticles("enchantmenttable", false, ePos.x, ePos.y, ePos.z, 2, 0.1, 0.1, 0.1, 0);
                        }
                    }
                } catch(e) {}
            }
            context.scheduleScript(1, freezeLoop);
        }
        c.scheduleScript(1, freezeLoop);
    }
}
```
