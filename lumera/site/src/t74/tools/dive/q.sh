for f in $(seq 4 48); do [ -s full/f00$(printf %02d $f).png ] && continue; until [ -e b1/mesh/fluid_mesh_00$(printf %02d $((f+1))).bobj.gz ] || ! pgrep -f "sim.py -- 190" >/dev/null; do sleep 5; done
bl/blender -b -P ren.py -- b1 $f 2048 24 full 2>&1 | grep "FRAME\|rror" >> q.log; done
