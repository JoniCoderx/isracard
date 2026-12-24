import bpy,sys,math,numpy as np
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];K=a[0];PCT=int(a[1]);SPP=int(a[2]);out=a[3]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;R=S.render
R.engine='CYCLES';S.cycles.samples=SPP;S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=10;S.cycles.transmission_bounces=10;S.cycles.transparent_max_bounces=12;S.cycles.caustics_refractive=False;S.cycles.sample_clamp_indirect=6
R.resolution_x=1080;R.resolution_y=1300;R.resolution_percentage=PCT;R.threads_mode='FIXED';R.threads=2;S.view_settings.view_transform='Standard';R.filepath=out;R.image_settings.file_format='PNG'
C=bpy.context.collection
def mat(n,col=(1,1,1),rough=.5,metal=0,trans=0,emit=0,ior=1.45,coat=0,sheen=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=(*col,1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Transmission Weight'].default_value=trans;I['IOR'].default_value=ior;I['Coat Weight'].default_value=coat;I['Sheen Weight'].default_value=sheen
    if emit:I['Emission Color'].default_value=(*col,1);I['Emission Strength'].default_value=emit
    return m
def bump(m,scale,st,detail=6):
    t=m.node_tree;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;b=t.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;t.links.new(n.outputs['Fac'],b.inputs['Height']);t.links.new(b.outputs['Normal'],t.nodes['Principled BSDF'].inputs['Normal'])
def obj(V,F,m,smooth=True,name='o'):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(map(int,f)) for f in F]);o=bpy.data.objects.new(name,me);C.objects.link(o);me.materials.append(m)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(F))
    return o
def grid(f,x0,x1,y0,y1,nx,ny,m):
    X,Y=np.meshgrid(np.linspace(x0,x1,nx),np.linspace(y0,y1,ny));P=np.stack(f(X,Y),-1).reshape(-1,3);i=np.arange(nx*ny).reshape(ny,nx);F=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4);return obj(P,F,m)
def lathe(r,z,m,loc,n=96,rot=(0,0,0),s=1):
    t=np.linspace(0,2*np.pi,n,endpoint=False);V=[(ri*math.cos(q),ri*math.sin(q),zi) for ri,zi in zip(r,z) for q in t];F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(r)-1) for j in range(n)];o=obj(V,F,m);o.location=loc;o.rotation_euler=rot;o.scale=(s,)*3;return o
def drop(m,loc,rot,s):t=np.linspace(.002,np.pi-.002,110);return lathe(np.sin(t)*np.sin(t/2)**1.55,np.cos(t),m,loc,rot=rot,s=s)
def area(loc,look,size,power,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=power;l.color=col;l.size=size
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);C.objects.link(o);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def soft(o):o.data.shape='ELLIPSE' if o.data.shape=='RECTANGLE' else 'DISK';return o
def dull(o):o.visible_glossy=False;return o
def world(c,st=1):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(*c,1);w.node_tree.nodes['Background'].inputs[1].default_value=st
def cam(loc,look,lens=60,shy=0,fs=None,focus=None):
    c=bpy.data.cameras.new('c');c.lens=lens;c.shift_y=shy;c.sensor_fit='VERTICAL';o=bpy.data.objects.new('c',c);C.objects.link(o);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if fs:c.dof.use_dof=True;c.dof.aperture_fstop=fs;c.dof.focus_distance=focus
def jewel(f,loc,h,strength=1.,tilt=0):   # the real piece, from its photograph, standing in the scene: it reflects and throws its shadow
    im=bpy.data.images.load(f);w=h*im.size[0]/im.size[1];m=bpy.data.materials.new('j');m.use_nodes=True;t=m.node_tree;t.nodes.clear();N=t.nodes.new;i=N('ShaderNodeTexImage');i.image=im;i.interpolation='Cubic';e=N('ShaderNodeEmission');e.inputs[1].default_value=strength;tr=N('ShaderNodeBsdfTransparent');mx=N('ShaderNodeMixShader');o=N('ShaderNodeOutputMaterial')
    t.links.new(i.outputs[0],e.inputs[0]);t.links.new(i.outputs[1],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(e.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o.inputs[0]);m.cycles.emission_sampling='NONE'
    p=obj([(-w/2,0,0),(w/2,0,0),(w/2,0,h),(-w/2,0,h)],[(0,1,2,3)],m,False,'jewel');uv=p.data.uv_layers.new();[setattr(uv.data[k],'uv',q) for k,q in enumerate([(0,0),(1,0),(1,1),(0,1)])];p.location=loc;p.rotation_euler=(tilt,0,0);return p
def cyl(r,z0,z1,m,x=0,y=0,b=.04,n=128):return lathe([.001,r-b,r-b*.3,r,r,.001],[z1,z1,z1-b*.3,z1-b,z0,z0],m,(x,y,0),n)
W='/tmp/claude-0/-home-user-isracard/cbce1d7f-fb80-59fc-b523-1be1a454b815/scratchpad/wd/'
if K=='icon':
    world((.012,.008,.004));m=mat('lac',(.006,.004,.003),.045,coat=1)
    def f(X,Y):r=np.hypot(X,(Y-.2));return X,Y,.13*np.sin(r*5.2-.6)*np.exp(-r*.2)*np.clip(r/.7,0,1)
    grid(f,-9,9,-7,14,620,720,m)
    g=mat('gold',(1,.62,.22),.16,1)
    for k,(rr,yy) in enumerate([(4.3,5.2),(3.35,4.6),(2.5,4.0)]):
        bpy.ops.mesh.primitive_torus_add(major_radius=rr,minor_radius=.05+.012*k,major_segments=200,minor_segments=24,location=(0,yy,2.7),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(g);bpy.ops.object.shade_smooth()
    [soft(area((0,10.4+.05*i,2.0),(0,3,1.2),2.2+1.9*i,105,(1,.55,.2))) for i in range(5)];area((-7,-2,7),(0,1,1),3,420,(1,.72,.4),7);area((7,1,4),(0,2,1),1.2,260,(1,.6,.28),8);area((0,-6,9),(0,0,0),5,120,(1,.8,.55))
    grid(lambda X,Z:(X,X*0+12,Z),-14,14,-3,14,4,4,mat('back',(.05,.022,.008),.9))
    jewel(W+'icon.png',(0,.1,.55),3.1);cam((0,-13.5,3.3),(0,0,1.35),52,-.075)
if K=='duet':      # two great forms that all but touch, and the light that passes between them
    world((.10,.20,.40),.45);st=mat('stone',(.20,.36,.64),.30,coat=.35);bump(st,2.2,.015)
    fl=mat('floor',(.035,.085,.19),.07,coat=1);bump(fl,1.4,.05);grid(lambda X,Y:(X,Y,X*0),-20,20,-10,30,4,4,fl)
    grid(lambda X,Z:(X,X*0+13,Z),-24,24,-2,24,4,4,mat('sky',(.72,.86,1),1,emit=.98))
    def disc(x,z,r,y,d,b):
        rr=[.001,r-b]+[r-b+b*math.sin(q) for q in np.linspace(.2,math.pi-.2,14)]+[r-b,.001];zz=[0,0]+[d/2-d/2*math.cos(q) for q in np.linspace(.2,math.pi-.2,14)]+[d,d]
        return lathe(rr,zz,st,(x,y+d,z),200,(math.pi/2,0,0))
    disc(-3.62,4.0,3.55,3.0,1.5,.35);disc(3.62,4.6,3.55,3.0,1.5,.35);cyl(2.55,-.1,.42,st,0,.5,.07)
    area((-6,-3,9),(-1,3,3),2.2,620,(.92,.97,1),6);area((7,-4,6),(2,3,3),1.6,300,(.75,.88,1),7);dull(soft(area((0,-9,8),(0,0,2),4,170)))
    jewel(W+'duet2.png',(0,.1,.47),1.9);cam((0,-14.5,3.6),(0,0,2.3),53,-.235)
if K=='tria':
    world((.75,.30,.24),.16);p=mat('plaster',(.40,.105,.075),.85);bump(p,34,.12);p2=mat('p2',(.50,.155,.11),.85);bump(p2,34,.12)
    # a thick wall with one opening, cut like the middle stone
    def wall(y,d,W2,H,cx,cz,ox,oz,c,m,z0=-1):
        O=[(cx-ox,cz-oz+c),(cx-ox+c,cz-oz),(cx+ox-c,cz-oz),(cx+ox,cz-oz+c),(cx+ox,cz+oz-c),(cx+ox-c,cz+oz),(cx-ox+c,cz+oz),(cx-ox,cz+oz-c)];E=[(-W2,cz-oz+c),(cx-ox+c,z0),(cx+ox-c,z0),(W2,cz-oz+c),(W2,cz+oz-c),(cx+ox-c,H),(cx-ox+c,H),(-W2,cz+oz-c)]
        V=[(x,y,z) for x,z in O+E]+[(x,y+d,z) for x,z in O];F=[]
        for i in range(8):j=(i+1)%8;F+=[(i,j,8+j,8+i),(16+i,16+j,j,i)]
        o=obj(V+[(-W2,y,z0),(W2,y,z0),(W2,y,H),(-W2,y,H)],F+[(8,24,9),(10,25,11),(12,26,13),(14,27,15)],m,False);return o
    wall(2.2,1.5,16,16,0,4.1,2.05,3.1,.85,p);wall(6.0,1.2,16,16,0,4.1,1.75,2.7,.75,p2)
    grid(lambda X,Y:(X,Y,X*0-.0),-20,20,-12,24,4,4,p2)
    grid(lambda X,Z:(X,X*0+16,Z),-20,20,-1,20,4,4,mat('sky',(1,.50,.33),1,emit=.62))
    st=mat('stone',(.62,.26,.19),.8);bump(st,30,.1)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=48,radius=.95,location=(-2.95,.3,.95));bpy.context.object.data.materials.append(st);bpy.ops.object.shade_smooth()
    drop(st,(3.0,.4,1.15),(0,0,0),1.15);cyl(2.2,0,.34,st,0,.6)
    l=bpy.data.lights.new('sun','SUN');l.energy=4.6;l.angle=.012;l.color=(1,.82,.62);o=bpy.data.objects.new('sun',l);C.objects.link(o);o.rotation_euler=(math.radians(52),math.radians(12),math.radians(-38))
    area((-6,-9,8),(0,0,3),8,120,(1,.6,.5));jewel(W+'tria.png',(0,.55,2.75),3.15);cam((0,-15,3.6),(0,0,3.0),52,-.03)
if K=='sillage':
    world((.02,.06,.045),.5);m=mat('silk',(.010,.135,.082),.33,metal=.35)
    def f(X,Z):
        u=X+.62*np.sin(Z*.42+.4)+.22*np.sin(Z*.95+X*.35);a=u*1.9;y=.62*np.sin(a)+.22*np.sin(2*a+.9+.5*np.sin(Z*.5))+.10*np.sin(3.1*a+Z*.55)
        y-=.38*np.exp(-((np.mod(a+2.2,2*np.pi)-np.pi)/.42)**2);return X+.24*np.cos(a),2.7+y*(.75+.25*np.sin(Z*.4)),Z
    grid(f,-8,8,-5,12,1100,500,m)
    area((-8,-2.5,7),(0,2.5,3),1.6,1150,(.86,1,.93),8);area((7,-1,2),(0,3,3),1.2,420,(1,.86,.62),8);area((0,-9,10),(0,0,3),4,160)
    jewel(W+'sillage.png',(0,.2,3.0),3.2);cam((0,-14.5,3.2),(0,0,3.0),52)
if K=='eclipse':
    world((.010,.008,.022));fl=mat('water',(.012,.010,.024),.05,coat=1);bump(fl,2.2,.1);grid(lambda X,Y:(X,Y,X*0),-20,20,-10,26,4,4,fl)
    grid(lambda X,Z:(X,X*0+11,Z),-20,20,-2,20,4,4,mat('back',(.085,.055,.15),.95))
    e=mat('light',(1,.72,.5),emit=9);bpy.ops.mesh.primitive_torus_add(major_radius=3.05,minor_radius=.055,major_segments=240,minor_segments=20,location=(0,5.2,3.75),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(e)
    e2=mat('l2',(.72,.62,1),emit=2.2);bpy.ops.mesh.primitive_torus_add(major_radius=3.95,minor_radius=.022,major_segments=240,minor_segments=12,location=(0,6.6,3.75),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(e2)
    sm=mat('step',(.10,.075,.17),.32,coat=.5)
    for r_,z in((3.3,.28),(2.65,.56),(2.0,.86)):cyl(r_,-.2,z,sm,0,1.2)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=64,radius=2.2,location=(0,6.9,3.75));bpy.context.object.data.materials.append(mat('moon',(.012,.008,.022),.7));bpy.ops.object.shade_smooth()
    area((-6,-4,8),(0,1,2),3,260,(.75,.68,1));area((6,-3,4),(0,1,2),1.4,190,(1,.72,.52),6);area((0,-8,7),(0,0,2),5,90)
    jewel(W+'eclipse.png',(0,.6,.85),2.75);cam((0,-14.5,3.6),(0,0,2.3),53,-.17)
bpy.ops.render.render(write_still=True)
