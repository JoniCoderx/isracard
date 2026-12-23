import bpy,sys,os,math,time
import numpy as np
a=sys.argv[sys.argv.index('--')+1:];src,frames,W,SPP,out=a[0],a[1],int(a[2]),int(a[3]),a[4]
UN=len(a)>5 and a[5]=='u'
f0,f1,st=[int(x) for x in (frames.split(':')+['1'])[:3]] if ':' in frames else (int(frames),int(frames),1)
bpy.ops.wm.open_mainfile(filepath=src+'.blend');sc=bpy.context.scene
D=bpy.data.objects['DOM'];s=D.modifiers['f'].domain_settings;s.cache_directory=os.path.abspath(src)
U=2.0;A=(.487,.53)
for o in list(sc.objects):
    if o.name.startswith('Sphere') or o.type=='MESH' and o is not D:o.hide_render=True
D.hide_render=True
def mat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;m.node_tree.nodes.clear();return m,m.node_tree.nodes,m.node_tree.links
# water
m,N,L=mat('water');o=N.new('ShaderNodeOutputMaterial');g=N.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=1.33;g.inputs['Roughness'].default_value=0.0;g.inputs['Color'].default_value=(.90,.965,1,1);L.new(g.outputs[0],o.inputs[0]);WM=m;ge=N.new('ShaderNodeNewGeometry');sx=N.new('ShaderNodeSeparateXYZ');lt_=N.new('ShaderNodeMath');lt_.operation='LESS_THAN';lt_.inputs[1].default_value=0.;ao=N.new('ShaderNodeOutputAOV');ao.aov_name='jw';L.new(ge.outputs['Position'],sx.inputs[0]);L.new(sx.outputs['Y'],lt_.inputs[0]);L.new(lt_.outputs[0],ao.inputs['Value'])
# the piece
m,N,L=mat('piece');o=N.new('ShaderNodeOutputMaterial');t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath('duetx.png'));t.interpolation='Cubic';e=N.new('ShaderNodeEmission');tr=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader')
L.new(t.outputs['Color'],e.inputs['Color']);e.inputs['Strength'].default_value=1.5;L.new(t.outputs['Alpha'],mx.inputs[0]);L.new(tr.outputs[0],mx.inputs[1]);L.new(e.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0])
ur=(-300/2048,3048/2048);vr=(-1800/2048,1.)
x0,x1=[(u-A[0])*U for u in ur];z1,z0=[-(v-A[1])*U for v in vr]
me=bpy.data.meshes.new('pl');me.from_pydata([(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1)],[],[(0,1,2,3)]);uv=me.uv_layers.new()
for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))):uv.data[i].uv=c
pl=bpy.data.objects.new('pl',me);sc.collection.objects.link(pl);pl.data.materials.append(m);pl.parent=bpy.data.objects['piv'];pl.visible_camera=False
# room
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;N.clear()
o=N.new('ShaderNodeOutputWorld');b=N.new('ShaderNodeBackground');tc=N.new('ShaderNodeTexCoord');sx=N.new('ShaderNodeSeparateXYZ');r=N.new('ShaderNodeValToRGB');mp=N.new('ShaderNodeMapRange');mp.inputs['From Min'].default_value=-1;L.new(tc.outputs['Generated'],sx.inputs[0]);L.new(sx.outputs['Z'],mp.inputs[0]);L.new(mp.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs[0]);L.new(b.outputs[0],o.inputs[0]);b.inputs[1].default_value=1
c=r.color_ramp;c.elements[0].position=.0;c.elements[0].color=(.0005,.002,.008,1);c.elements[1].position=1;c.elements[1].color=(.002,.006,.016,1)
for p_,co in((.36,(.0008,.004,.014,1)),(.47,(.002,.009,.030,1)),(.52,(.003,.012,.040,1)),(.62,(.002,.008,.024,1))):k=c.elements.new(p_);k.color=co
def area(loc,look,sx_,sy_,e,col):
    from mathutils import Vector
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx_;l.size_y=sy_;l.energy=e;l.color=col;q=bpy.data.objects.new('a',l);sc.collection.objects.link(q);q.location=loc;q.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return q
area((-3.0,5.0,4.3),(0,0,.1),1.3,3.2,1150,(.80,.92,1))
area((3.6,5.0,4.2),(0,0,.1),.9,3.0,850,(.60,.80,1))
area((0,.6,5.0),(0,0,0),3.8,.7,260,(.9,.96,1))
area((-4.2,-1.0,1.9),(0,0,.1),.35,2.4,90,(1,1,1))
area((4.4,-1.4,1.4),(0,0,.1),.25,2.0,40,(.8,.9,1))
m,N,L=mat('back');o=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');gr=N.new('ShaderNodeTexGradient');gr.gradient_type='SPHERICAL';rr=N.new('ShaderNodeValToRGB');L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],gr.inputs[0]);L.new(gr.outputs[0],rr.inputs[0]);L.new(rr.outputs[0],e.inputs[0]);L.new(e.outputs[0],o.inputs[0]);mp.inputs['Scale'].default_value=(.13,.13,.21);rr.color_ramp.interpolation='B_SPLINE'
c=rr.color_ramp;c.elements[0].color=(.0012,.0030,.009,1);c.elements[1].color=(.013,.042,.135,1);k=c.elements.new(.45);k.color=(.0022,.0075,.026,1)
bm=bpy.data.meshes.new('bk');bm.from_pydata([(-40,0,-20),(40,0,-20),(40,0,30),(-40,0,30)],[],[(0,1,2,3)]);bo=bpy.data.objects.new('bk',bm);bo.location=(.2,9,.9)
if UN:
    bo.location=(.2,9,1.6);e.inputs[1].default_value=2.2;b.inputs[1].default_value=2.2
if 1:pass;sc.collection.objects.link(bo);bm.materials.append(m)
# the lens: straight on, above the water, shifted down, so the piece keeps its shape
HB=2.8;WB=4.9;cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
DI=7.;CX=.60*WB/2*.415;CX=(1.55-.95)/2*1.96;CZ=.35;cz=1.15
co.location=(CX,-DI,cz);co.rotation_euler=(math.pi/2,0,0);cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;cam.lens=36*DI/WB;cam.shift_y=(CZ-cz)/WB
cam.dof.use_dof=True;cam.dof.focus_distance=DI;cam.dof.aperture_fstop=.32*cam.lens/50*50/ (cam.lens) * 6
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=14;cy.transmission_bounces=12;cy.transparent_max_bounces=8;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.sample_clamp_indirect=6
sc.render.use_persistent_data=True
sc.render.resolution_x=W;sc.render.resolution_y=round(W*HB/WB/2)*2;sc.render.resolution_percentage=100;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
vl=sc.view_layers[0];av=vl.aovs.add();av.name='jw';av.type='VALUE'
sc.use_nodes=True;T=sc.node_tree;T.nodes.clear();rl=T.nodes.new('CompositorNodeRLayers');cp=T.nodes.new('CompositorNodeComposite');T.links.new(rl.outputs['Image'],cp.inputs[0]);fo=T.nodes.new('CompositorNodeOutputFile');fo.base_path=os.path.abspath(out);fo.format.file_format='PNG';fo.format.color_mode='BW';fo.format.color_depth='8';fo.file_slots[0].path='m';T.links.new(rl.outputs['jw'],fo.inputs[0])
sc.render.image_settings.file_format='PNG'
wo=None
for f in range(f0,f1+1,st):
    t=time.time();sc.frame_set(f);h=min(1,max(0,(f-17)/19.));h=h*h*(3-2*h);cz=(-.62 if UN else 1.15+(.05-1.15)*h);co.location[2]=cz;cam.shift_y=(CZ-cz)/WB;dg=bpy.context.evaluated_depsgraph_get();ev=D.evaluated_get(dg);M=ev.to_mesh();n=len(M.vertices);co_=np.empty(n*3,'f');M.vertices.foreach_get('co',co_);co_=co_.reshape(-1,3)
    fi=np.empty(len(M.polygons)*1,'i');ls=np.empty(len(M.polygons),'i');lt=np.empty(len(M.polygons),'i');M.polygons.foreach_get('loop_start',ls);M.polygons.foreach_get('loop_total',lt);li=np.empty(len(M.loops),'i');M.loops.foreach_get('vertex_index',li)
    mw=np.array(D.matrix_world);co_=co_@mw[:3,:3].T+mw[:3,3];ev.to_mesh_clear()
    print('verts',n,'faces',len(ls),'z',co_[:,2].min(),co_[:,2].max(),'med',np.median(co_[co_[:,2]>-.3][:,2]),set(lt[:9]))
    # towards the edge of the tank the surface settles to flat, and open water carries on beyond it
    HX,HY=2.3,1.5;ex=np.minimum(HX-np.abs(co_[:,0]),HY-np.abs(co_[:,1]));k=np.minimum(np.clip((ex-.05)/.45,0,1),np.clip((HY-.05+co_[:,1])/.85,0,1));k=k*k*(3-2*k);z=co_[:,2].copy()
    band=(z>-.55)&(z<.40);co_[:,2]=np.where(band,z*k,z);flat=band&(k<1e-3)
    keepv=(ex>.03)&(co_[:,2]>-1.02)&~((ex<.10)&(np.abs(co_[:,2])>.02))
    F=li.reshape(-1,lt[0]) if (lt==lt[0]).all() else None
    F=F[keepv[F].all(1)];used=np.unique(F);mp_=np.full(n,-1,'i');mp_[used]=np.arange(len(used));V=co_[used];fl_=flat[used];ax=np.where(fl_,HX-np.abs(V[:,0]),9);ay=np.where(fl_,HY-np.abs(V[:,1]),9);V[:,0]+=np.sign(V[:,0])*60*(ax<.075);V[:,1]+=np.sign(V[:,1])*np.where(V[:,1]<0,9 if UN else 5,60)*(ay<.075);F=mp_[F]
    nm=bpy.data.meshes.new('wm');nm.from_pydata(V.tolist(),[],F.tolist());nm.polygons.foreach_set('use_smooth',[True]*len(F));nm.materials.append(WM)
    if wo:old=wo.data;wo.data=nm;bpy.data.meshes.remove(old)
    else:wo=bpy.data.objects.new('wo',nm);sc.collection.objects.link(wo)
    sc.render.filepath=os.path.abspath(f'{out}/f{f:04d}.png');bpy.ops.render.render(write_still=True);print('FRAME',f,round(time.time()-t,1),flush=True)
