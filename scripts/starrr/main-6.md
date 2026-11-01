# starrr.js — main() (satır 1)

[← starrr.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](main-5.md)

```javascript
                        var list = backup[layerY];
                        var ww = cctx.getWorld();
                        
                        for (var k = 0; k < list.length; k++) {
                            var b = list[k];
                            ww.setBlock(b.state, b.x, b.y, b.z);
                            if (Math.random() < 0.05) spawnFx(cctx, "endRod", b.x, b.y + 0.5, b.z, 1, 0, 0, 0, 0);
                        }
                        ww.playSound("minecraft:block.chorus_flower.grow", ex, layerY, ez, 2.5, 1.3);
                    });
                })(currentY, delayCounter);
                
                delayCounter += 2; 
            }
        });
    }
}
```
