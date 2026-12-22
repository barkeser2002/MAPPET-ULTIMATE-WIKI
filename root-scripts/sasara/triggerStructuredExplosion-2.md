# sasara.js — triggerStructuredExplosion() (satır 146)

[← sasara.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](triggerStructuredExplosion.md)

```javascript
                            blocks.push(bx_block);
                            blocks.push(by_block);
                            blocks.push(bz_block);
                            blocks.push(idIdx);
                            blocks.push(state.getMeta());

                            if (by_block < minY) minY = by_block;
                            if (by_block > maxY) maxY = by_block;
                        }
                    }
                }
            }
        }
    }

    c.setValue("blocksToRestore", blocks);
    c.setValue("blocksIdList", idList);
    c.setValue("currentRestoreY", minY);
    c.setValue("maxRestoreY", maxY);

    for (var i = 0; i < blocks.length; i += 5) {
        world.setBlock(mappet.createBlockState("minecraft:air", 0), blocks[i], blocks[i + 1], blocks[i + 2]);
    }
}
```
