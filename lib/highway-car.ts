import {
  BoxGeometry, CylinderGeometry, DirectionalLight, Group, HemisphereLight, Mesh,
  MeshStandardMaterial, OrthographicCamera, Scene, WebGLRenderer, type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type CarMotion = { distance: number; horizontal: boolean; direction: 1 | -1 };

export function createHighwayCar(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(100, 100, false);

  const scene = new Scene();
  const vehicle = new Group();
  scene.add(vehicle);

  const camera = new OrthographicCamera(-1.52, 1.52, 1.52, -1.52, .1, 30);
  camera.position.set(0, 6.8, 4.8);
  camera.lookAt(0, .42, 0);

  const daylight = new DirectionalLight(0xf5faff, 3);
  daylight.position.set(-3, 6, 5);
  const rimLight = new DirectionalLight(0xd0e6ff, 2.2);
  rimLight.position.set(3, 4, -5);
  scene.add(new HemisphereLight(0xe4f0ff, 0x393542, 2), daylight, rimLight);

  const paint = new MeshStandardMaterial({ color: 0x3e424b, metalness: .42, roughness: .33 });
  const glazing = new MeshStandardMaterial({ color: 0x122637, metalness: .32, roughness: .21 });
  const trim = new MeshStandardMaterial({ color: 0x151820, roughness: .74 });
  const grille = new MeshStandardMaterial({ color: 0xb1b9c2, metalness: .32, roughness: .3 });
  const headlights = new MeshStandardMaterial({ color: 0xcde4ff, emissive: 0xc6e4ff, emissiveIntensity: .42 });
  const taillights = new MeshStandardMaterial({ color: 0xf33d50, emissive: 0xcf112a, emissiveIntensity: .58 });
  const materials = [paint, glazing, trim, grille, headlights, taillights];
  const geometries = new Set<BufferGeometry>();

  function mount(geometry: BufferGeometry, material: MeshStandardMaterial, x: number, y: number, z: number, parent = vehicle) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    geometries.add(geometry);
    return mesh;
  }

  function panel(width: number, height: number, depth: number, material: MeshStandardMaterial, x: number, y: number, z: number) {
    return mount(new BoxGeometry(width, height, depth), material, x, y, z);
  }

  mount(new RoundedBoxGeometry(1.26, .46, 2.4, 2, .11), paint, 0, .42, 0);
  mount(new RoundedBoxGeometry(1.02, .47, 1.25, 2, .105), paint, 0, .74, -.32);
  mount(new RoundedBoxGeometry(1.12, .115, .68, 2, .05), paint, 0, .65, .77);

  const windshield = mount(new RoundedBoxGeometry(.85, .29, .07, 1, .025), glazing, 0, .81, .287);
  windshield.rotation.x = -.26;
  panel(.82, .23, .035, glazing, 0, .81, -.945);
  panel(.7, .018, .78, glazing, 0, .982, -.32);

  for (const side of [-1, 1]) {
    panel(.025, .23, .89, glazing, side * .502, .81, -.32);
    panel(.033, .25, .045, trim, side * .521, .81, -.29);
    panel(.075, .055, .95, trim, side * .42, 1, -.32);
    panel(.14, .08, .10, paint, side * .59, .74, .265);
    panel(.20, .081, .045, headlights, side * .443, .544, 1.193);
    panel(.23, .083, .034, taillights, side * .43, .52, -1.195);
  }

  panel(.67, .21, .032, trim, 0, .447, 1.206);
  for (const height of [.379, .449, .519]) {
    panel(.66, .024, .021, grille, 0, height, 1.228);
  }
  panel(.98, .047, .052, trim, 0, .264, 1.207);
  panel(.83, .047, .04, trim, 0, .26, -1.205);

  const wheels: Group[] = [];
  const tireGeometry = new CylinderGeometry(.25, .25, .15, 18);
  const hubGeometry = new CylinderGeometry(.15, .15, .022, 12);
  const spokeGeometry = new BoxGeometry(.018, .26, .025);
  for (const side of [-1, 1]) {
    for (const axle of [-.79, .79]) {
      const wheel = new Group();
      wheel.position.set(side * .595, .255, axle);
      vehicle.add(wheel);
      wheels.push(wheel);
      mount(tireGeometry, trim, 0, 0, 0, wheel).rotation.z = Math.PI / 2;
      mount(hubGeometry, paint, side * .076, 0, 0, wheel).rotation.z = Math.PI / 2;
      for (let spoke = 0; spoke < 3; spoke++) {
        mount(spokeGeometry, grille, side * .091, 0, 0, wheel).rotation.x = spoke * Math.PI / 3;
      }
    }
  }

  let previous: CarMotion | undefined;
  function render(motion: CarMotion) {
    if (previous && previous.distance === motion.distance && previous.horizontal === motion.horizontal && previous.direction === motion.direction) return;
    previous = motion;
    vehicle.rotation.y = (motion.horizontal ? Math.PI / 2 : 0) + (motion.direction === -1 ? Math.PI : 0) + .19;
    for (const wheel of wheels) wheel.rotation.x = motion.distance / 12;
    renderer.render(scene, camera);
  }

  return {
    render,
    dispose() {
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      renderer.dispose();
    },
  };
}
