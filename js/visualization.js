/**
 * 3D Visualization Engine
 * Main Three.js scene management and rendering
 */

class QuantumVisualization {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.quantumSimulator = null;
        this.circuitBuilder = null;
        this.blochSphere = null;
        this.ibmIntegration = null;
        
        this.animationId = null;
        this.isAnimating = true;
        this.animationSpeed = 1.0;
        
        this.initialize();
    }

    initialize() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupLighting();
        this.setupControls();
        this.setupEventListeners();
        
        // Initialize components
        this.quantumSimulator = new QuantumSimulator();
        this.circuitBuilder = new CircuitBuilder(this.scene, this.quantumSimulator);
        this.blochSphere = new BlochSphere('blochSphere');
        this.ibmIntegration = new IBMIntegration();
        
        // Start animation loop
        this.animate();
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a0a);
        
        // Add fog for depth
        this.scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);
    }

    setupCamera() {
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 0, 5);
        this.camera.lookAt(0, 0, 0);
    }

    setupRenderer() {
        const canvas = document.getElementById('quantumCanvas');
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true,
            alpha: true
        });
        
        this.renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
    }

    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
        this.scene.add(ambientLight);
        
        // Main directional light
        const directionalLight = new THREE.DirectionalLight(0x00d4ff, 1.0);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -10;
        directionalLight.shadow.camera.right = 10;
        directionalLight.shadow.camera.top = 10;
        directionalLight.shadow.camera.bottom = -10;
        this.scene.add(directionalLight);
        
        // Point lights for quantum effects
        const pointLight1 = new THREE.PointLight(0x00d4ff, 0.5, 10);
        pointLight1.position.set(-3, 2, 3);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0xff6b6b, 0.3, 8);
        pointLight2.position.set(3, -2, 2);
        this.scene.add(pointLight2);
        
        // Rim light
        const rimLight = new THREE.DirectionalLight(0x4ecdc4, 0.2);
        rimLight.position.set(-5, -5, -5);
        this.scene.add(rimLight);
    }

    setupControls() {
        // Simple orbit controls (you can replace with OrbitControls if available)
        this.controls = {
            target: new THREE.Vector3(0, 0, 0),
            distance: 5,
            azimuth: 0,
            elevation: 0,
            minDistance: 2,
            maxDistance: 20
        };
        
        this.updateCameraPosition();
    }

    setupEventListeners() {
        const canvas = document.getElementById('quantumCanvas');
        
        // Mouse controls
        let isMouseDown = false;
        let mouseX = 0;
        let mouseY = 0;
        
        canvas.addEventListener('mousedown', (e) => {
            isMouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (isMouseDown) {
                const deltaX = e.clientX - mouseX;
                const deltaY = e.clientY - mouseY;
                
                this.controls.azimuth -= deltaX * 0.01;
                this.controls.elevation += deltaY * 0.01;
                this.controls.elevation = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.controls.elevation));
                
                this.updateCameraPosition();
                
                mouseX = e.clientX;
                mouseY = e.clientY;
            }
        });
        
        canvas.addEventListener('mouseup', () => {
            isMouseDown = false;
        });
        
        // Wheel zoom
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            this.controls.distance += e.deltaY * 0.01;
            this.controls.distance = Math.max(this.controls.minDistance, Math.min(this.controls.maxDistance, this.controls.distance));
            this.updateCameraPosition();
        });
        
        // Touch controls for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        });
        
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;
            
            this.controls.azimuth -= deltaX * 0.01;
            this.controls.elevation += deltaY * 0.01;
            this.controls.elevation = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.controls.elevation));
            
            this.updateCameraPosition();
            
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        });
    }

    updateCameraPosition() {
        const x = this.controls.distance * Math.cos(this.controls.elevation) * Math.sin(this.controls.azimuth);
        const y = this.controls.distance * Math.sin(this.controls.elevation);
        const z = this.controls.distance * Math.cos(this.controls.elevation) * Math.cos(this.controls.azimuth);
        
        this.camera.position.set(x, y, z);
        this.camera.lookAt(this.controls.target);
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        if (this.isAnimating) {
            // Update quantum effects
            this.updateQuantumEffects();
            
            // Update circuit animations
            this.updateCircuitAnimations();
        }
        
        // Render scene
        this.renderer.render(this.scene, this.camera);
    }

    updateQuantumEffects() {
        const time = Date.now() * 0.001 * this.animationSpeed;
        
        // Animate qubit meshes
        if (this.circuitBuilder && this.circuitBuilder.qubitMeshes) {
            this.circuitBuilder.qubitMeshes.forEach((qubitMesh, index) => {
                // Gentle floating animation
                qubitMesh.position.y += Math.sin(time + index) * 0.001;
                
                // Pulsing glow
                const glowMesh = qubitMesh.children.find(child => child.material && child.material.opacity === 0.3);
                if (glowMesh) {
                    glowMesh.material.opacity = 0.3 + Math.sin(time * 2 + index) * 0.1;
                }
            });
        }
        
        // Animate gate meshes
        if (this.circuitBuilder && this.circuitBuilder.circuit) {
            this.circuitBuilder.circuit.forEach(gate => {
                // Subtle rotation for active gates
                if (gate.mesh) {
                    gate.mesh.rotation.y += 0.005 * this.animationSpeed;
                }
            });
        }
    }

    updateCircuitAnimations() {
        // Update any running circuit animations
        // This would be called when executing circuits step by step
    }

    handleResize() {
        const canvas = document.getElementById('quantumCanvas');
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
        
        // Update Bloch sphere
        if (this.blochSphere) {
            this.blochSphere.handleResize();
        }
    }

    // Reset camera to default position
    resetCamera() {
        this.controls.azimuth = 0;
        this.controls.elevation = 0;
        this.controls.distance = 5;
        this.updateCameraPosition();
    }

    // Toggle animation
    toggleAnimation() {
        this.isAnimating = !this.isAnimating;
        const button = document.getElementById('toggleAnimation');
        if (button) {
            const icon = button.querySelector('i');
            icon.className = this.isAnimating ? 'fas fa-pause' : 'fas fa-play';
        }
    }

    // Set animation speed
    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }

    // Add quantum particle effects
    addQuantumParticles() {
        const particleCount = 100;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Random positions
            positions[i3] = (Math.random() - 0.5) * 20;
            positions[i3 + 1] = (Math.random() - 0.5) * 20;
            positions[i3 + 2] = (Math.random() - 0.5) * 20;
            
            // Quantum colors
            const color = new THREE.Color();
            color.setHSL(Math.random() * 0.3 + 0.5, 0.8, 0.6);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }
        
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.6
        });
        
        const particleSystem = new THREE.Points(particles, particleMaterial);
        this.scene.add(particleSystem);
        
        // Animate particles
        const animateParticles = () => {
            const positions = particles.attributes.position.array;
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                positions[i3 + 1] += 0.01;
                if (positions[i3 + 1] > 10) {
                    positions[i3 + 1] = -10;
                }
            }
            particles.attributes.position.needsUpdate = true;
            
            if (this.isAnimating) {
                requestAnimationFrame(animateParticles);
            }
        };
        
        animateParticles();
    }

    // Add quantum field visualization
    addQuantumField() {
        const fieldGeometry = new THREE.PlaneGeometry(20, 20, 50, 50);
        const fieldMaterial = new THREE.ShaderMaterial({
            uniforms: {
                time: { value: 0 },
                color: { value: new THREE.Color(0x00d4ff) }
            },
            vertexShader: `
                varying vec2 vUv;
                varying vec3 vPosition;
                void main() {
                    vUv = uv;
                    vPosition = position;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float time;
                uniform vec3 color;
                varying vec2 vUv;
                varying vec3 vPosition;
                void main() {
                    float wave = sin(vPosition.x * 0.5 + time) * cos(vPosition.y * 0.5 + time);
                    float alpha = (wave + 1.0) * 0.1;
                    gl_FragColor = vec4(color, alpha);
                }
            `,
            transparent: true,
            side: THREE.DoubleSide
        });
        
        const fieldMesh = new THREE.Mesh(fieldGeometry, fieldMaterial);
        fieldMesh.rotation.x = -Math.PI / 2;
        fieldMesh.position.y = -2;
        this.scene.add(fieldMesh);
        
        // Animate field
        const animateField = () => {
            fieldMaterial.uniforms.time.value = Date.now() * 0.001;
            if (this.isAnimating) {
                requestAnimationFrame(animateField);
            }
        };
        
        animateField();
    }

    // Cleanup
    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.renderer) {
            this.renderer.dispose();
        }
        
        // Dispose of geometries and materials
        this.scene.traverse((object) => {
            if (object.geometry) {
                object.geometry.dispose();
            }
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}

// Export for use in other modules
window.QuantumVisualization = QuantumVisualization;