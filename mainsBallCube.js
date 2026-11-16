import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ================================
// Scene
// ================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(
  0x08152a
);

// ================================
// Camera
// ================================
const camera =
  new THREE.PerspectiveCamera(
    75,
    window.innerWidth /
      window.innerHeight,
    0.1,
    1000
  );

camera.position.set(
  10,
  8,
  12
);

camera.lookAt(
  0,
  0,
  0
);

// ================================
// Renderer
// ================================
const renderer =
  new THREE.WebGLRenderer({
    antialias: true
  });

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

document.body.appendChild(
  renderer.domElement
);

// ================================
// OrbitControls
// ================================
const controls =
  new OrbitControls(
    camera,
    renderer.domElement
  );

controls.enableDamping = true;
controls.dampingFactor = 0.05;

// ================================
// Light
// ================================
const light =
  new THREE.PointLight(
    0xffffff,
    300,
    100
  );

light.position.set(
  5,
  8,
  5
);

scene.add(light);

const ambientLight =
  new THREE.AmbientLight(
    0xffffff,
    2
  );

scene.add(
  ambientLight
);

// ================================
// Wheel Class
// ================================
class Wheel
  extends THREE.Object3D {

  constructor(
    radius,
    width,
    color,
    x,
    y,
    z
  ) {

    super();

    const geometry =
      new THREE.CylinderGeometry(
        radius,
        radius,
        width,
        16
      );

    const material =
      new THREE.MeshPhongMaterial(
        {
          color: color,
          wireframe: true
        }
      );

    this.mesh =
      new THREE.Mesh(
        geometry,
        material
      );

    this.mesh.rotation.x =
      Math.PI / 2;

    this.position.set(
      x,
      y,
      z
    );

    this.add(
      this.mesh
    );
  }

  rotateWheel(speed) {

    this.rotation.z +=
      speed;

  }

}

// ================================
// ToyTrain Class
// ================================
class ToyTrain
  extends THREE.Group {

  constructor(color) {

    super();

    const body =
      new THREE.Mesh(
        new THREE.CylinderGeometry(
          1,
          1,
          4,
          16
        ),
        new THREE.MeshPhongMaterial(
          {
            color: color,
            wireframe: true
          }
        )
      );

    body.rotation.z =
      Math.PI / 2;

    body.position.set(
      0,
      1,
      0
    );

    this.add(body);

    const cabin =
      new THREE.Mesh(
        new THREE.BoxGeometry(
          2,
          3,
          2
        ),
        new THREE.MeshPhongMaterial(
          {
            color: color,
            wireframe: true
          }
        )
      );

    cabin.position.set(
      2,
      2,
      0
    );

    this.add(cabin);

    const chimney =
      new THREE.Mesh(
        new THREE.CylinderGeometry(
          0.3,
          0.3,
          1,
          16
        ),
        new THREE.MeshPhongMaterial(
          {
            color: color,
            wireframe: true
          }
        )
      );

    chimney.position.set(
      -1.5,
      2.2,
      0
    );

    this.add(chimney);

    this.wheels = [];

    const wheel1 =
      new Wheel(
        0.9,
        0.3,
        0xff0000,
        2.0,
        1.0,
        -1.1
      );

    const wheel2 =
      new Wheel(
        0.9,
        0.3,
        0xff0000,
        2.0,
        1.0,
        1.1
      );

    const wheel3 =
      new Wheel(
        0.55,
        0.25,
        0xffff00,
        -1.0,
        0.45,
        -1.1
      );

    const wheel4 =
      new Wheel(
        0.55,
        0.25,
        0xffff00,
        0.2,
        0.45,
        -1.1
      );

    const wheel5 =
      new Wheel(
        0.55,
        0.25,
        0xffff00,
        -1.0,
        0.45,
        1.1
      );

    const wheel6 =
      new Wheel(
        0.55,
        0.25,
        0xffff00,
        0.2,
        0.45,
        1.1
      );

    this.add(wheel1);
    this.add(wheel2);
    this.add(wheel3);
    this.add(wheel4);
    this.add(wheel5);
    this.add(wheel6);

    this.wheels.push(
      wheel1,
      wheel2,
      wheel3,
      wheel4,
      wheel5,
      wheel6
    );

    const customPivot =
      new THREE.Vector3(
        2,
        0,
        0
      );

    this.children.forEach(
      (child) => {

        child.position.sub(
          customPivot
        );

      }
    );

  }

  rotateWheels(speed) {

    this.wheels.forEach(
      (wheel) => {

        wheel.rotateWheel(
          speed
        );

      }
    );

  }

}

// ================================
// 円形線路
// ================================

const centerRadius = 9.5;
const railWidth = 1.5;
const railThickness = 0.08;

const RailGroup =
  new THREE.Group();

const innerRadius =
  centerRadius - railWidth / 2;

const outerRadius =
  centerRadius + railWidth / 2;

// レール材質

const railMaterial =
  new THREE.MeshStandardMaterial({
    color: 0x777777,
    roughness: 0.4,
    metalness: 0.2
  });

// 内側レール

const innerRail =
  new THREE.Mesh(
    new THREE.TorusGeometry(
      innerRadius,
      railThickness,
      12,
      100
    ),
    railMaterial
  );

innerRail.rotation.x =
  Math.PI / 2;

// 外側レール

const outerRail =
  new THREE.Mesh(
    new THREE.TorusGeometry(
      outerRadius,
      railThickness,
      12,
      100
    ),
    railMaterial
  );

outerRail.rotation.x =
  Math.PI / 2;

RailGroup.add(innerRail);
RailGroup.add(outerRail);

// ================================
// 黄色スケルトン枕木
// ================================

const sleeperGeometry =
  new THREE.BoxGeometry(
    0.3,
    0.2,
    2.3
  );

const sleeperMaterial =
  new THREE.MeshPhongMaterial({
    color: 0xffff00,
    wireframe: true
  });

const sleeperTemplate =
  new THREE.Mesh(
    sleeperGeometry,
    sleeperMaterial
  );

const sleepersGroup =
  new THREE.Group();

for (let i = 0; i < 30; i++) {

  const pivot =
    new THREE.Group();

  const sleeper =
    sleeperTemplate.clone();

  sleeper.position.set(
    0,
    0,
    centerRadius
  );

  pivot.add(
    sleeper
  );

  pivot.rotation.y =
    i * Math.PI * 2 / 30;

  sleepersGroup.add(
    pivot
  );
}

RailGroup.add(
  sleepersGroup
);

scene.add(
  RailGroup
);

// ================================
// 機関車１台
// ================================

const toytrain =
  new ToyTrain(
    0x00ff00
  );

const orbitGroup =
  new THREE.Group();

orbitGroup.add(
  toytrain
);

toytrain.position.set(
  centerRadius,
  0,
  0
);

// 機関車の向き

toytrain.rotation.y =
  Math.PI / 2;

scene.add(
  orbitGroup
);

// ================================
// Animation
// ================================

function animate() {

  requestAnimationFrame(
    animate
  );

  orbitGroup.rotation.y -=
    0.01;

  toytrain.rotateWheels(
    0.1
  );

  controls.update();

  renderer.render(
    scene,
    camera
  );
}

animate();

// ================================
// Resize
// ================================

window.addEventListener(
  "resize",
  () => {

    camera.aspect =
      window.innerWidth /
      window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

  }
);