import * as THREE from "three";

// Cross sections of the portrait in source pixels: y, center, half-width,
// front depth, rear depth. The head pivots with the original neck rig.
const rings = [
  [12,463,1,0,0], [25,460,93,79,106], [55,458,146,135,155],
  [95,460,188,173,187], [147,465,216,193,211], [204,468,225,201,220],
  [254,471,214,200,221], [303,474,186,194,218], [339,476,178,193,210],
  [379,477,160,196,196], [420,478,154,194,171], [462,480,148,187,139],
  [503,481,128,177,87], [541,482,92,164,18], [565,482,56,151,-69],
  [579,482,1,120,-120],
];

export function portraitGeometry() {
  const geometry = new THREE.PlaneGeometry(1, 1, 128, 144);
  const { position, uv, color = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3) } = geometry.attributes;
  const smooth = THREE.MathUtils.smoothstep;
  for (let i = 0; i < position.count; i++) {
    const y = 12 + (1 - uv.getY(i)) * 567;
    const k = rings.findIndex((r, j) => j > 0 && r[0] >= y);
    const a = rings[k-1], b = rings[k];
    const t = (y-a[0])/(b[0]-a[0]);
    const [,cx,w,front,back] = a.map((v,j)=> THREE.MathUtils.lerp(v,b[j],t));
    const angle = (uv.getX(i)-0.5)*Math.PI*2;
    const cos = Math.cos(angle);
    const x = w*Math.sin(angle);
    const bump = (dx:number, dy:number, sx:number, sy:number) =>
      Math.exp(-(((Math.abs(x)-dx)/sx)**2 + ((y-dy)/sy)**2));
    const features = 31*bump(0,391,31,27) + 19*bump(0,357,22,61)
      - 11*bump(76,320,42,22) + 10*bump(87,382,56,42)
      + 12*bump(0,470,68,28) + 14*bump(0,535,54,37);
    const z = (front-back)/2 + (front+back)/2*cos + features*smooth(cos,0,0.6);
    position.setXYZ(i, x/194, (591-y)/194, z/194);
    const side = 1-smooth(cos,-0.22,0.08);
    const hair = side*(1-smooth(y,435,512));
    const sampleY = THREE.MathUtils.lerp(y,92,hair);
    const sampleX = THREE.MathUtils.lerp(cx+x,465+x*0.42,hair);
    uv.setXY(i,sampleX/898,1-sampleY/900);
    const shade = 0.42+0.58*smooth(cos,-0.4,0.65);
    color.setXYZ(i,shade,shade,shade);
  }
  geometry.setAttribute("color",color);
  geometry.computeVertexNormals();
  return geometry;
}

export function attachPortrait(root: THREE.Object3D) {
  const head = root.getObjectByName("spine006");
  const face = root.getObjectByName("Plane007") as THREE.Mesh | undefined;
  const brow = head?.getObjectByName("eyebrow_L");
  if (!head || !face || !brow) return;
  const restY = brow.position.y;
  const geometry = portraitGeometry();
  const uv = geometry.getAttribute("uv");
  const moving: Array<{ i: number; v: number; lid: number; lift: number }> = [];
  for (let i=0; i<uv.count; i++) {
    const x = uv.getX(i)*898;
    const y = (1-uv.getY(i))*900;
    if (y<230 || y>360 || geometry.attributes.position.getZ(i)<0.5) continue;
    const dx = Math.abs(x-(x<478?401:555));
    if (dx>62) continue;
    const dy = y-(x<478?324:318);
    const weight = 1-THREE.MathUtils.smoothstep(dx,23,46);
    const lid = weight*(1-THREE.MathUtils.smoothstep(Math.abs(dy),5,29))*(dy<2?-17:15);
    const lift = (1-THREE.MathUtils.smoothstep(dx,35,62))*
      (1-THREE.MathUtils.smoothstep(Math.abs(dy+43),8,32));
    moving.push({i,v:uv.getY(i),lid,lift});
  }
  const texture = new THREE.TextureLoader().load("/images/mypicnbg.png", () => {
    for (const name of ["Plane007","EYEs001","Eyebrow","Ear001","hair"]) {
      const object = root.getObjectByName(name);
      if (object) object.visible = false;
    }
    head.add(mesh);
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map:texture, vertexColors:true, roughness:0.88, emissiveMap:texture,
    emissive:0xffffff, emissiveIntensity:0.29,
  });
  const mesh = new THREE.Mesh(geometry,material);
  mesh.rotation.x = -0.097;
  mesh.position.set(0,-0.06,0.13);
  mesh.onBeforeRender = () => {
    const weights = face.morphTargetInfluences;
    const blink = Math.min(1,(weights?.[1] ?? 0)*0.6+(weights?.[2] ?? 0));
    const rise = THREE.MathUtils.clamp((brow.position.y-restY)*170,-10,15);
    for (const {i,v,lid,lift} of moving) uv.setY(i,v-(blink*lid+rise*lift)/900);
    uv.needsUpdate = true;
  };
}
