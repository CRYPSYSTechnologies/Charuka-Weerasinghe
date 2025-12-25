// Three.js Background Logic
let scene, camera, renderer, particles, mouse = { x: 0, y: 0 };
const particleCount = 5000;
const positions = new Float32Array(particleCount * 3);
const velocities = [];

function initBackground() {
    const container = document.getElementById('bg-canvas');
    if (!container) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0); // Transparent
    container.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();

    // Initialize particles in a sphere
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        const radius = 15 + Math.random() * 5;

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);

        velocities.push({
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02
        });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.2, // Slightly smaller for better aesthetic
        color: 0x822e81, // Dark Magenta base
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    animate();
}

function onMouseMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
}

function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);

    const posAttr = particles.geometry.attributes.position;
    const mouseForce = 3;

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        let x = posAttr.array[i3];
        let y = posAttr.array[i3 + 1];
        let z = posAttr.array[i3 + 2];

        // Mouse interaction
        const dx = mouse.x * 30 - x;
        const dy = mouse.y * 30 - y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 20) {
            const force = (20 - dist) / 20;
            velocities[i].x += (dx / dist) * force * mouseForce * 0.01;
            velocities[i].y += (dy / dist) * force * mouseForce * 0.01;
        }

        // Return to sphere shape
        const currentDist = Math.sqrt(x * x + y * y + z * z);
        const targetDist = 17;
        const returnForce = (targetDist - currentDist) * 0.001;

        velocities[i].x += (x / currentDist) * returnForce;
        velocities[i].y += (y / currentDist) * returnForce;
        velocities[i].z += (z / currentDist) * returnForce;

        // Apply velocity with damping
        velocities[i].x *= 0.98;
        velocities[i].y *= 0.98;
        velocities[i].z *= 0.98;

        posAttr.array[i3] += velocities[i].x;
        posAttr.array[i3 + 1] += velocities[i].y;
        posAttr.array[i3 + 2] += velocities[i].z;
    }

    posAttr.needsUpdate = true;

    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;

    // Color cycling (optional, but requested "plasma" feel)
    const time = Date.now() * 0.0005;
    const h = (360 * (1.0 + time) % 360) / 360;
    // We can keep it simple or oscillate between palette colors. 
    // For now, let's stick to the magenta provided, or maybe oscillate
    // particles.material.color.setHSL(h, 0.5, 0.5); 

    renderer.render(scene, camera);
}

document.addEventListener('DOMContentLoaded', initBackground);
