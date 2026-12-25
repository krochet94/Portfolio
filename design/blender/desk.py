"""Build the hero desk scene, export it for the site and render a poster.

blender -b --factory-startup --python design/blender/desk.py   (from the repo root)

Writes:
  public/models/desk.glb       the interactive 3D scene (three.js loads it)
  public/img/desk-poster.webp  still render (fallback without WebGL, social preview)

Clickable groups are empties named hot_<id>; the site maps each id to a section:
  hot_phonealone -> PhoneAlone, hot_corelis -> CoreLIS, hot_teachsmart -> TeachSmartSolution,
  hot_venzync -> Venzync, hot_laptop -> Experience, hot_mug -> Contact.
"""
import bpy, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
GLB = os.path.join(ROOT, "public", "models", "desk.glb")
POSTER = os.path.join(ROOT, "public", "img", "desk-poster.webp")

# Palette shared with src/style.css (the old Krochet navy/teal theme)
INK = (0.016, 0.184, 0.282)       # #042f48, page background (bottom of the gradient)
DESK = (0.035, 0.255, 0.353)      # #09415a, the old card navy
MAT = (0.008, 0.122, 0.188)       # #021f30, deep navy desk mat
TEAL = (0.176, 0.831, 0.749)
AMBER = (0.961, 0.620, 0.043)
CORAL = (0.984, 0.443, 0.522)
VIOLET = (0.545, 0.475, 0.957)
LAVENDER = (0.722, 0.651, 0.890)  # #b8a6e3, Venzync's main colour (dark mode)
PLUM = (0.369, 0.310, 0.549)      # #5e4f8c, Venzync's main colour (light mode)
PAPER = (0.92, 0.90, 0.85)
STEEL = (0.55, 0.58, 0.66)
DARK = (0.06, 0.07, 0.10)


def lin(c):
    """sRGB 0-1 -> linear, so the colours match the CSS."""
    return tuple(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c)


_mats = {}


def mat(name, color, rough=0.55, metal=0.0, emit=0.0, alpha=1.0):
    if name in _mats:
        return _mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    c = lin(color) + (1.0,)
    b.inputs["Base Color"].default_value = c
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = c
        b.inputs["Emission Strength"].default_value = emit
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
        try:
            m.surface_render_method = "BLENDED"
        except Exception:
            m.blend_method = "BLEND"
    _mats[name] = m
    return m


def finish(obj, material, parent=None, bevel=0.0, smooth=False):
    obj.data.materials.append(material)
    if bevel:
        mod = obj.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 3
        mod.limit_method = "ANGLE"
    if smooth:
        bpy.ops.object.shade_smooth()
    if parent:
        obj.parent = parent
    return obj


def box(name, size, loc, material, parent=None, bevel=0.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return finish(o, material, parent, bevel)


def cyl(name, r, depth, loc, material, parent=None, verts=32, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object
    o.name = name
    return finish(o, material, parent, bevel, smooth=True)


def group(name, loc=(0, 0, 0)):
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=loc)
    e = bpy.context.object
    e.name = name
    return e


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


reset()
scene = bpy.context.scene

# ---------- desk ----------
desk = group("desk")
box("desk_top", (6.4, 3.6, 0.16), (0, 0, -0.08), mat("desk", DESK, 0.7), desk, bevel=0.05)
box("desk_mat", (3.2, 1.9, 0.02), (-0.3, 0.1, 0.01), mat("mat", MAT, 0.9), desk, bevel=0.01)

# ---------- laptop (Experience) ----------
lap = group("hot_laptop", (-0.3, 0.35, 0))
box("lap_base", (2.0, 1.35, 0.07), (0, -0.1, 0.035), mat("alu", STEEL, 0.35, 0.6), lap, bevel=0.02)
box("lap_keys", (1.7, 0.6, 0.005), (0, 0.0, 0.072), mat("keys", DARK, 0.8), lap)
box("lap_pad", (0.6, 0.35, 0.004), (0, -0.52, 0.071), mat("pad", (0.45, 0.48, 0.55), 0.4, 0.4), lap)
hinge = group("lap_hinge", (-0.3, 0.92, 0.07))
hinge.parent = lap
hinge.location = (0, 0.57, 0.07)
hinge.rotation_euler = (math.radians(-12), 0, 0)
box("lap_lid", (2.0, 0.06, 1.3), (0, 0.03, 0.65), mat("alu", STEEL), hinge, bevel=0.02)
box("lap_screen", (1.86, 0.01, 1.16), (0, -0.005, 0.66), mat("screen", INK, 0.3, emit=0.6), hinge)
# code lines on the screen
lines = [(0.0, 0.9, TEAL), (0.15, 0.6, VIOLET), (0.15, 0.75, PAPER), (0.3, 0.45, AMBER),
         (0.3, 0.7, PAPER), (0.15, 0.5, CORAL), (0.0, 0.3, TEAL), (0.0, 0.8, PAPER), (0.15, 0.55, VIOLET)]
for i, (indent, w, col) in enumerate(lines):
    x = -0.8 + indent + w / 2
    box(f"lap_code{i}", (w, 0.004, 0.045), (x, -0.012, 1.13 - i * 0.105),
        mat(f"code_{col}", col, 0.4, emit=2.2), hinge)

# ---------- phone (PhoneAlone) ----------
ph = group("hot_phonealone", (1.75, -0.35, 0))
ph.rotation_euler = (0, 0, math.radians(-18))
stand = mat("stand", (0.18, 0.21, 0.32), 0.5)
box("ph_stand_base", (0.7, 0.55, 0.06), (0, 0, 0.03), stand, ph, bevel=0.02)
box("ph_stand_back", (0.6, 0.06, 0.55), (0, 0.15, 0.3), stand, ph, bevel=0.02, rot=(math.radians(-18), 0, 0))
tilt = group("ph_tilt")
tilt.parent = ph
tilt.location = (0, 0.06, 0.58)
tilt.rotation_euler = (math.radians(-18), 0, 0)
box("ph_body", (0.5, 0.06, 1.0), (0, 0, 0), mat("phone", DARK, 0.25, 0.3), tilt, bevel=0.06)
box("ph_screen", (0.44, 0.005, 0.92), (0, -0.032, 0.005), mat("phscreen", CORAL, 0.3, emit=1.4), tilt)
# a tiny "room" on the screen: floor + product block
box("ph_room_floor", (0.44, 0.004, 0.3), (0, -0.036, -0.29), mat("phfloor", AMBER, 0.4, emit=1.2), tilt)
box("ph_room_item", (0.14, 0.004, 0.3), (0, -0.039, -0.08), mat("phitem", PAPER, 0.4, emit=1.6), tilt)

# ---------- lab rack (CoreLIS) ----------
lab = group("hot_corelis", (-2.35, -0.2, 0))
lab.rotation_euler = (0, 0, math.radians(14))
rack = mat("rack", (0.85, 0.87, 0.92), 0.5)
box("lab_base", (1.15, 0.45, 0.06), (0, 0, 0.03), rack, lab, bevel=0.015)
box("lab_shelf", (1.15, 0.45, 0.04), (0, 0, 0.42), rack, lab, bevel=0.015)
for sx in (-0.55, 0.55):
    box(f"lab_post{sx}", (0.05, 0.4, 0.42), (sx, 0, 0.23), rack, lab)
glass = mat("glass", (0.85, 0.95, 1.0), 0.05, alpha=0.35)
liquids = [TEAL, CORAL, AMBER, VIOLET]
for i, col in enumerate(liquids):
    x = -0.39 + i * 0.26
    h = 0.62
    cyl(f"lab_tube{i}", 0.075, h, (x, 0, 0.36), glass, lab)
    cyl(f"lab_liquid{i}", 0.062, 0.26 + i * 0.04, (x, 0, 0.2 + (0.26 + i * 0.04) / 2 - 0.13 + 0.02),
        mat(f"liq_{i}", col, 0.3, emit=0.8), lab)
    cyl(f"lab_cap{i}", 0.08, 0.07, (x, 0, 0.7), mat(f"cap_{i}", col, 0.5), lab)
# barcode label on the base front
for i in range(14):
    w = 0.008 if i % 3 else 0.016
    box(f"lab_bar{i}", (w, 0.004, 0.035), (-0.12 + i * 0.018, -0.227, 0.03), mat("bar", DARK, 0.6), lab)

# ---------- lesson plans (TeachSmartSolution) ----------
ts = group("hot_teachsmart", (1.65, 1.05, 0))
ts.rotation_euler = (0, 0, math.radians(8))
books = [(VIOLET, 0.0), (TEAL, math.radians(6)), (AMBER, math.radians(-4))]
z = 0
for i, (col, r) in enumerate(books):
    t = 0.13
    box(f"ts_book{i}", (1.0, 0.72, t), (0, 0, z + t / 2), mat(f"book_{i}", col, 0.6), ts, bevel=0.015,
        rot=(0, 0, r))
    box(f"ts_pages{i}", (0.96, 0.7, t * 0.75), (0.03, 0, z + t / 2), mat("paper", PAPER, 0.8), ts,
        rot=(0, 0, r))
    z += t
# checklist sheet + check marks on top (the QA / approval workflow)
box("ts_sheet", (0.7, 0.5, 0.008), (0, 0, z + 0.004), mat("paper", PAPER), ts, rot=(0, 0, math.radians(-6)))
for i in range(3):
    box(f"ts_line{i}", (0.36, 0.035, 0.006), (0.08, 0.13 - i * 0.12, z + 0.011), mat("ink", DESK, 0.6), ts,
        rot=(0, 0, math.radians(-6)))
    box(f"ts_tick{i}", (0.07, 0.07, 0.008), (-0.2, 0.15 - i * 0.12, z + 0.012),
        mat("tick", TEAL, 0.4, emit=1.0), ts, rot=(0, 0, math.radians(-6)))
cyl("ts_pencil", 0.025, 0.8, (0.05, -0.45, 0.03), mat("pencil", AMBER, 0.5), ts, verts=6,
    rot=(0, math.radians(90), math.radians(20)))

# ---------- pharmacy shelf items (Venzync) ----------
vz = group("hot_venzync", (-1.25, -1.2, 0))
vz.rotation_euler = (0, 0, math.radians(-10))
white = mat("bottle", (0.95, 0.95, 0.97), 0.3)
cyl("vz_bottle", 0.17, 0.5, (0.12, 0.08, 0.25), white, vz, verts=40, bevel=0.01)
cyl("vz_cap", 0.18, 0.12, (0.12, 0.08, 0.56), mat("vzcap", LAVENDER, 0.4), vz, verts=40, bevel=0.01)
cyl("vz_label", 0.172, 0.22, (0.12, 0.08, 0.24), mat("vzlabel", PLUM, 0.5, emit=0.4), vz, verts=40)
# blister pack lying flat in front: foil card + two rows of bubbles
box("vz_blister", (0.5, 0.3, 0.015), (-0.32, -0.12, 0.008), mat("foil", (0.78, 0.8, 0.84), 0.25, 0.7), vz,
    rot=(0, 0, math.radians(12)))
for i in range(4):
    for j in range(2):
        x = -0.48 + i * 0.105
        y = -0.18 + j * 0.11
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.035, location=(x, y, 0.018), segments=16, ring_count=8)
        o = bpy.context.object
        o.name = f"vz_pill{i}{j}"
        o.scale = (1, 1, 0.55)
        finish(o, mat("pill", LAVENDER, 0.3, emit=0.6), vz, smooth=True)
# small medicine box behind the bottle
box("vz_box", (0.32, 0.18, 0.4), (-0.28, 0.24, 0.2), mat("vzbox", PAPER, 0.7), vz, bevel=0.01)
box("vz_box_band", (0.322, 0.182, 0.08), (-0.28, 0.24, 0.28), mat("vzband", LAVENDER, 0.5, emit=0.3), vz)

# ---------- mug (Contact) ----------
mug = group("hot_mug", (-1.55, 1.15, 0))
cer = mat("mug", TEAL, 0.35)
cyl("mug_body", 0.22, 0.48, (0, 0, 0.24), cer, mug, verts=40, bevel=0.01)
cyl("mug_coffee", 0.195, 0.01, (0, 0, 0.44), mat("coffee", (0.24, 0.14, 0.08), 0.2), mug, verts=40)
bpy.ops.mesh.primitive_torus_add(major_radius=0.12, minor_radius=0.035, location=(0.24, 0, 0.25),
                                 rotation=(math.radians(90), 0, 0))
h = bpy.context.object
h.name = "mug_handle"
finish(h, cer, mug, smooth=True)

# ---------- plant (decor) ----------
plant = group("plant", (2.65, 0.75, 0))
cyl("plant_pot", 0.2, 0.34, (0, 0, 0.17), mat("pot", CORAL, 0.7), plant, verts=24)
leaf = mat("leaf", (0.2, 0.62, 0.42), 0.6)
for i, (x, y, zz, s) in enumerate([(0, 0, 0.5, 0.2), (0.12, 0.05, 0.62, 0.15), (-0.1, -0.06, 0.66, 0.14),
                                    (0.02, 0.1, 0.78, 0.12)]):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=s, location=(x, y, zz))
    o = bpy.context.object
    o.name = f"plant_leaf{i}"
    finish(o, leaf, plant)

# ---------- export GLB ----------
os.makedirs(os.path.dirname(GLB), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=GLB, export_format="GLB", export_apply=True, export_yup=True,
                          export_cameras=False, export_lights=False)
print("exported", GLB, os.path.getsize(GLB), "bytes")

# ---------- poster render ----------
bpy.ops.object.camera_add(location=(0, -6.4, 4.6))
cam = bpy.context.object
cam.data.lens = 42
target = group("cam_target", (0, 0.15, 0.35))
c = cam.constraints.new("TRACK_TO")
c.target = target
scene.camera = cam

bpy.ops.object.light_add(type="AREA", location=(-3, -3, 5))
key = bpy.context.object
key.data.energy = 900
key.data.size = 4
key.rotation_euler = (math.radians(40), 0, math.radians(-35))
bpy.ops.object.light_add(type="POINT", location=(3, 2, 2.5))
rim = bpy.context.object
rim.data.energy = 300
rim.data.color = lin(TEAL)

world = bpy.data.worlds.new("world")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = lin(INK) + (1,)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0

for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = eng
        break
    except TypeError:
        continue
scene.render.resolution_x = 1600
scene.render.resolution_y = 1000
scene.render.film_transparent = True   # poster sits on the page gradient
scene.view_settings.view_transform = "Standard"
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 82
scene.render.filepath = POSTER
bpy.ops.render.render(write_still=True)
print("rendered", POSTER)
scene.render.film_transparent = False  # covers keep the navy backdrop

# ---------- project covers (close-ups of each desk object) ----------
COVERS = {
    "corelis": ((-2.35, -0.2, 0.35), (-1.1, -2.6, 1.55)),
    "teachsmart": ((1.65, 1.05, 0.3), (2.6, -0.9, 1.7)),
    "venzync": ((-1.25, -1.2, 0.25), (0.0, -3.5, 1.35)),

}
scene.render.resolution_x = 960
scene.render.resolution_y = 600
cam.data.lens = 50
for slug, (look, pos) in COVERS.items():
    target.location = look
    cam.location = pos
    scene.render.filepath = os.path.join(ROOT, "public", "img", f"cover-{slug}.webp")
    bpy.ops.render.render(write_still=True)
    print("rendered cover", slug)
