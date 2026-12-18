
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

/* =========================
   SCENE
========================= */

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x020204);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 0, 7.5);

const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("ringCanvas"),
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.5;
renderer.outputColorSpace = THREE.SRGBColorSpace;

/* =========================
   LIGHTS
========================= */

scene.add(new THREE.AmbientLight(0xffffff, 1.1));

const mainLight = new THREE.PointLight(
    0xffffff, 100, 20
);
mainLight.position.set(2, 3, 5);
scene.add(mainLight);

const blueLight = new THREE.PointLight(
    0x91baff, 80, 15
);
blueLight.position.set(-4, 1, 3);
scene.add(blueLight);

const backLight = new THREE.PointLight(
    0xffffff, 120, 15
);
backLight.position.set(0, 3, -4);
scene.add(backLight);

const bottomLight = new THREE.PointLight(
    0x8299d8, 50, 12
);
bottomLight.position.set(0, -3, 2);
scene.add(bottomLight);

/* =========================
   RING GROUP
========================= */

const ringGroup = new THREE.Group();
scene.add(ringGroup);

ringGroup.rotation.x = 0.12;

/* =========================
   SILVER RING
========================= */

const silverMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xdce1ec,
    metalness: 0.95,
    roughness: 0.13,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0
});

const ringGeometry = new THREE.TorusGeometry(
    1.25,
    0.145,
    32,
    180
);

const silverRing = new THREE.Mesh(
    ringGeometry,
    silverMaterial
);

ringGroup.add(silverRing);

/* Inner silver edge */

const innerMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 1,
    roughness: 0.12,
    transparent: true,
    opacity: 0
});

const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.045, 16, 180),
    innerMaterial
);

innerRing.position.z = -0.04;
ringGroup.add(innerRing);

/* Outer highlight */

const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.018, 12, 180),
    new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0
    })
);

outerRing.position.z = 0.13;
ringGroup.add(outerRing);

/* =========================
   DIAMOND
========================= */

const diamondGroup = new THREE.Group();

diamondGroup.position.set(0, 1.38, 0);
ringGroup.add(diamondGroup);

/* Main gemstone */

const diamondMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xddeaff,
    metalness: 0.05,
    roughness: 0.015,
    transmission: 0.35,
    thickness: 1.5,
    ior: 2.4,
    clearcoat: 1,
    flatShading: true,
    transparent: true,
    opacity: 0
});

const diamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.43, 0),
    diamondMaterial
);

diamond.scale.set(1, 0.85, 0.8);
diamondGroup.add(diamond);

/* Diamond crown */

const crownMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe7eaf1,
    metalness: 1,
    roughness: 0.13,
    transparent: true,
    opacity: 0
});

const crown = new THREE.Mesh(
    new THREE.CylinderGeometry(
        0.27, 0.17, 0.13, 8
    ),
    crownMaterial
);

crown.position.y = -0.34;
diamondGroup.add(crown);

/* Diamond prongs */

const prongMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 1,
    roughness: 0.15,
    transparent: true,
    opacity: 0
});

for (let i = 0; i < 6; i++) {

    const angle = (i / 6) * Math.PI * 2;

    const prong = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.018, 0.025, 0.32, 8
        ),
        prongMaterial
    );

    prong.position.set(
        Math.cos(angle) * 0.29,
        -0.18,
        Math.sin(angle) * 0.29
    );

    prong.rotation.z = Math.cos(angle) * 0.35;
    prong.rotation.x = Math.sin(angle) * 0.35;

    diamondGroup.add(prong);
}

/* =========================
   PARTICLE RING
========================= */

const PARTICLE_COUNT = 4500;

const particleGeometry = new THREE.BufferGeometry();

const positions = new Float32Array(
    PARTICLE_COUNT * 3
);

const startPositions = new Float32Array(
    PARTICLE_COUNT * 3
);

const targetPositions = new Float32Array(
    PARTICLE_COUNT * 3
);

for (let i = 0; i < PARTICLE_COUNT; i++) {

    const index = i * 3;

    /* Random starting position */

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(
        2 * Math.random() - 1
    );

    const distance = 2.5 + Math.random() * 3;

    startPositions[index] =
        distance * Math.sin(phi) * Math.cos(theta);

    startPositions[index + 1] =
        distance * Math.sin(phi) * Math.sin(theta);

    startPositions[index + 2] =
        distance * Math.cos(phi);

    /* Target position on torus */

    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;

    const radius = 1.25;
    const tube = 0.15;

    targetPositions[index] =
        (radius + tube * Math.cos(v)) * Math.cos(u);

    targetPositions[index + 1] =
        (radius + tube * Math.cos(v)) * Math.sin(u);

    targetPositions[index + 2] =
        tube * Math.sin(v);
    
    positions[index] = startPositions[index];
    positions[index + 1] = startPositions[index + 1];
    positions[index + 2] = startPositions[index + 2];
}

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xeaf3ff,
    size: 0.022,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
});

const particleRing = new THREE.Points(
    particleGeometry,
    particleMaterial
);

ringGroup.add(particleRing);

/* =========================
   EXTRA PARTICLES
========================= */

const extraCount = 1600;

const extraGeometry = new THREE.BufferGeometry();

const extraPositions = new Float32Array(
    extraCount * 3
);

for (let i = 0; i < extraCount; i++) {

    const i3 = i * 3;

    extraPositions[i3] =
        (Math.random() - 0.5) * 11;

    extraPositions[i3 + 1] =
        (Math.random() - 0.5) * 9;

    extraPositions[i3 + 2] =
        (Math.random() - 0.5) * 8;
}

extraGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(extraPositions, 3)
);

const extraMaterial = new THREE.PointsMaterial({
    color: 0xbcd7ff,
    size: 0.018,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const extraParticles = new THREE.Points(
    extraGeometry,
    extraMaterial
);

scene.add(extraParticles);

/* =========================
   STARS
========================= */

const starCount = 3500;

const starGeometry = new THREE.BufferGeometry();

const starPositions = new Float32Array(
    starCount * 3
);

for (let i = 0; i < starCount; i++) {

    const i3 = i * 3;

    starPositions[i3] =
        (Math.random() - 0.5) * 35;

    starPositions[i3 + 1] =
        (Math.random() - 0.5) * 25;

    starPositions[i3 + 2] =
        -Math.random() * 25;
}

starGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.025,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true
});

const stars = new THREE.Points(
    starGeometry,
    starMaterial
);

scene.add(stars);

/* =========================
   LIGHT ORBITS
========================= */

function createOrbit(radius, color, rotation) {

    const points = [];

    for (let i = 0; i <= 200; i++) {

        const angle = (i / 200) * Math.PI * 2;

        points.push(
            new THREE.Vector3(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius * 0.65,
                0
            )
        );
    }

    const geometry = new THREE.BufferGeometry()
        .setFromPoints(points);

    const material = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0
    });

    const line = new THREE.Line(
        geometry,
        material
    );

    line.rotation.z = rotation;

    scene.add(line);

    return line;
}

const orbit1 = createOrbit(2.1, 0xbcd6ff, 0.5);
const orbit2 = createOrbit(2.5, 0xffffff, -0.7);
const orbit3 = createOrbit(2.8, 0x789bdc, 1.2);

/* =========================
   GLOW SPRITE
========================= */

function createGlow() {

    const canvas = document.createElement("canvas");

    canvas.width = 256;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createRadialGradient(
        128, 128, 0,
        128, 128, 128
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.8)");
    gradient.addColorStop(0.15, "rgba(190,215,255,0.35)");
    gradient.addColorStop(0.5, "rgba(100,140,255,0.08)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new THREE.CanvasTexture(canvas);

    const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0
        })
    );

    sprite.scale.set(4, 4, 1);

    scene.add(sprite);

    return sprite;
}

const glow = createGlow();

/* =========================
   ANIMATION
========================= */

const clock = new THREE.Clock();

let elapsed = 0;

function animate() {

    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    elapsed += delta;

    /* Particle formation */

    const formation = Math.min(
        Math.max((elapsed - 1) / 5, 0),
        1
    );

    const smooth = formation * formation *
        (3 - 2 * formation);

    for (let i = 0; i < PARTICLE_COUNT; i++) {

        const index = i * 3;

        positions[index] =
            THREE.MathUtils.lerp(
                startPositions[index],
                targetPositions[index],
                smooth
            );

        positions[index + 1] =
            THREE.MathUtils.lerp(
                startPositions[index + 1],
                targetPositions[index + 1],
                smooth
            );

        positions[index + 2] =
            THREE.MathUtils.lerp(
                startPositions[index + 2],
                targetPositions[index + 2],
                smooth
            );
    }

    particleGeometry.attributes.position.needsUpdate = true;

    /* Metallic ring appears */

    const metalProgress = THREE.MathUtils.clamp(
        (elapsed - 5.5) / 2,
        0,
        1
    );

    silverMaterial.opacity = metalProgress;
    innerMaterial.opacity = metalProgress;
    outerRing.material.opacity = metalProgress * 0.8;

    /* Diamond appears */

    const diamondProgress = THREE.MathUtils.clamp(
        (elapsed - 5.8) / 1.5,
        0,
        1
    );

    diamondMaterial.opacity = diamondProgress;
    crownMaterial.opacity = diamondProgress;
    prongMaterial.opacity = diamondProgress;

    diamond.scale.setScalar(
        0.01 + diamondProgress * 0.99
    );

    /* Particles fade after formation */

    particleMaterial.opacity =
        1 - THREE.MathUtils.clamp(
            (elapsed - 7) / 2,
            0,
            0.65
        );

    /* Slow 3D rotation */

    const rotationProgress = THREE.MathUtils.clamp(
        (elapsed - 7) / 4,
        0,
        1
    );

    ringGroup.rotation.y =
        Math.sin(elapsed * 0.35) *
        0.5 * rotationProgress;

    ringGroup.rotation.x =
        0.12 +
        Math.sin(elapsed * 0.25) *
        0.12 * rotationProgress;

    ringGroup.rotation.z =
        Math.sin(elapsed * 0.18) *
        0.035 * rotationProgress;

    /* Diamond sparkle */

    diamond.rotation.y += delta * 0.12;

    /* Orbits appear */

    const orbitProgress = THREE.MathUtils.clamp(
        (elapsed - 6) / 3,
        0,
        1
    );

    orbit1.material.opacity = orbitProgress * 0.4;
    orbit2.material.opacity = orbitProgress * 0.25;
    orbit3.material.opacity = orbitProgress * 0.2;

    orbit1.rotation.z += delta * 0.08;
    orbit2.rotation.z -= delta * 0.05;
    orbit3.rotation.z += delta * 0.03;

    /* Background motion */

    stars.rotation.y += delta * 0.003;
    stars.rotation.x += delta * 0.001;

    extraParticles.rotation.y += delta * 0.008;

    /* Glow */

    glow.material.opacity =
        Math.max(0, Math.sin(elapsed * 1.2)) *
        0.25 *
        metalProgress;

    glow.material.opacity +=
        metalProgress * 0.08;

    /* Camera breathing */

    camera.position.z =
        7.5 + Math.sin(elapsed * 0.2) * 0.12;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

/* =========================
   RESIZE
========================= */

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
});
