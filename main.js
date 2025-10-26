// main.js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

//setting the scene , or background to be black
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);


//setting the camera , for a drone view
const camera = new THREE.PerspectiveCamera(75, 800/600, 0.1, 200);
camera.position.set(0, 10, 15);
camera.lookAt(0, 0, 0);

//Rendering it , afterwards ill use renderer.render(scene,camera)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  //being able to move with mouse around the assignment
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

//ambinet lightning is like a global lightning
const ambient = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambient);

//directional light it is like Sun 
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
directionalLight.position.set(6, 10, 6);
scene.add(directionalLight);

//it just gives me the coordinates where the light directional light hits from
const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 0.8);
scene.add(directionalLightHelper);
//renderer.render(scene, camera);

//it shows coordinates of the x,y,z axis 
const axisHelper = new THREE.AxesHelper(15);
axisHelper.position.set(0, 3, 0);
scene.add(axisHelper);


//creating the floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 24.5,5),
  new THREE.MeshStandardMaterial({
    color: 0x3fae4a,
    roughness: 1,
    metalness: 0
  })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
floor.receiveShadow = true;
scene.add(floor);

//  renderer.render(scene, camera);


//creating the roads 
const road = new THREE.Mesh(
  new THREE.PlaneGeometry(24, 1.0),
  new THREE.MeshPhongMaterial({
    color: 0x777777,
    shininess: 25,
    specular: 0x222222
  })
);
road.rotation.x = -Math.PI / 2;
road.rotation.z = -Math.PI / 2;
road.position.set(0, 0.1, 0);
scene.add(road);

const roadOneHalf = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 1),
  new THREE.MeshPhongMaterial({
    color: 0x777777,
    shininess: 25,
    specular: 0x222222
  })
);
roadOneHalf.rotation.x = -Math.PI / 2;
roadOneHalf.rotation.y = -Math.PI * 2;
roadOneHalf.rotation.z = 2.9;

roadOneHalf.position.x = 10;
roadOneHalf.position.z = 9.5;
roadOneHalf.position.y=0.1;
scene.add(roadOneHalf);

const roadSecondHalf = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 1),
  new THREE.MeshPhongMaterial({
    color: 0x777777,
    shininess: 25,
    specular: 0x222222
  })
);
roadSecondHalf.rotation.x = -Math.PI / 2;
roadSecondHalf.rotation.y = 0;
roadSecondHalf.rotation.z = 0;
roadSecondHalf.position.set(-10, 0.08, 7.);
scene.add(roadSecondHalf);

//The builidings of the Campus
const buildingOneLeft = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 1.5, 12),
  new THREE.MeshStandardMaterial({ color: 0x87CEFA })
);
buildingOneLeft.position.set(-1.5, 0.85, -2.0);
scene.add(buildingOneLeft);

const buildingOneRight = new THREE.Mesh(
  new THREE.BoxGeometry(4, 3, 8),
  new THREE.MeshPhongMaterial({
    color: 0x87CEEB,
    shininess: 60,
    specular: 0x222222
  })
);
buildingOneRight.position.set(3, 1.5, -3.8);
scene.add(buildingOneRight);

const buildingThreeLeft = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 1.5, 3.5),
  new THREE.MeshLambertMaterial({ color: 0x87CEFA })
);
buildingThreeLeft.position.set(-1.5, 0.8, 10);
scene.add(buildingThreeLeft);

function animate() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();