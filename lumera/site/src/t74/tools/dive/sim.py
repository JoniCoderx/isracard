import bpy,sys,math,os,time
from mathutils import Matrix
a=sys.argv[sys.argv.index("--")+1:];RES=int(a[0]);N=int(a[1]);out=os.path.abspath(a[2])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
sc.frame_start=1;sc.frame_end=N;sc.render.fps=24
A=(.487,.53);U=2.0
def P(u,v):return((u-A[0])*U,-(v-A[1])*U)
# where the piece is, frame by frame (centre height)
def zc(f,dt=.0125):
    f=max(f,4);t=(f-8)*dt;v0=9.5;k=6.0      # touches at f=8
    z0=.36
    return z0-v0*t if t<0 else z0-(v0/k)*(1-math.exp(-k*t))*.92
piv=bpy.data.objects.new('piv',None);sc.collection.objects.link(piv)
def pear(u,v,a,b,ang):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1);o=bpy.context.object
    o.scale=(a*U,.11,b*U);o.rotation_euler=(0,ang,0);x,z=P(u,v);o.location=(x,0,z);o.parent=piv
    m=o.modifiers.new('f','FLUID');m.fluid_type='EFFECTOR';e=m.effector_settings;e.effector_type='COLLISION';e.surface_distance=0;e.subframes=4;return o
pear(.31,.515,.150,.092,.26);pear(.63,.583,.165,.108,.18)
for o_ in piv.children:o_.scale[1]=.16
pear(.475,.555,.235,.150,.20);piv.children[-1].scale[1]=.36
for f in range(1,N+2):piv.location=(0,0,zc(f));piv.keyframe_insert('location',frame=f)
def curves(a):return a.fcurves
for c in curves(piv.animation_data.action):
    for k in c.keyframe_points:k.interpolation='LINEAR'
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,.25));d=bpy.context.object;d.scale=(4.6,3.0,2.9);bpy.ops.object.transform_apply(location=False,scale=True)
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,-.70));w=bpy.context.object;w.scale=(5.0,3.4,1.40);bpy.ops.object.transform_apply(location=False,scale=True)
m=w.modifiers.new('f','FLUID');m.fluid_type='FLOW';m.flow_settings.flow_type='LIQUID';m.flow_settings.flow_behavior='GEOMETRY'
m=d.modifiers.new('f','FLUID');m.fluid_type='DOMAIN';s=m.domain_settings
s.domain_type='LIQUID';s.resolution_max=RES;s.cache_directory=out;s.cache_type='ALL';s.cache_frame_start=1;s.cache_frame_end=N
s.time_scale=.13;s.use_adaptive_timesteps=True;s.timesteps_min=2;s.timesteps_max=8;s.cfl_condition=2.5
s.flip_ratio=.98;s.particle_randomness=.08;s.particle_number=2;s.particle_band_width=4;s.use_fractions=True
s.use_diffusion=True;s.surface_tension=.012;s.viscosity_base=1;s.viscosity_exponent=5
for k in('left','right','front','back'):setattr(s,f'use_collision_border_{k}',True)
s.use_collision_border_top=False
s.use_mesh=True;s.mesh_scale=2;s.mesh_particle_radius=1.6;s.mesh_generator='IMPROVED';s.mesh_smoothen_pos=1;s.mesh_smoothen_neg=1;s.mesh_concave_lower=.4;s.mesh_concave_upper=3.5
s.use_spray_particles=True;s.use_foam_particles=False;s.sndparticle_potential_min_wavecrest=1.5
s.cache_data_format='OPENVDB' if hasattr(s,'cache_data_format') else s.cache_data_format
bpy.context.view_layer.objects.active=d;d.name='DOM'
bpy.ops.wm.save_as_mainfile(filepath=out+'.blend')
t=time.time();print(bpy.ops.fluid.bake_all());print('bake',time.time()-t)
bpy.ops.wm.save_as_mainfile(filepath=out+'.blend')
