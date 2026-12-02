import * as THREE from "three";

// An empty three.js game: a white page with the game's canvas, a scene, a camera and the frame loop. Nothing else;
// build the game here. (Lit materials such as MeshStandardMaterial need a light: add one with your first mesh.)
const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
camera.position.set(0, 2, 6);
camera.lookAt(0, 0, 0);

// Let the agent read live values of the game (AI Game Dev's bridge; absent outside the app), e.g.:
// window.aigd?.expose("player", player);

function resize(): void {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(1, height);
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

/** The game's per-frame logic. `dt`: seconds since the last frame (capped), e.g. `mesh.position.x += speed * dt`. */
function update(dt: number): void {
  void dt; // nothing moves yet
}

const timer = new THREE.Timer();
renderer.setAnimationLoop((time) => {
  timer.update(time);
  update(Math.min(timer.getDelta(), 0.05));
  renderer.render(scene, camera);
});

window.aigd?.marker("ready");
