/**
 * 3D Quantum Gate Models
 * Creates and manages 3D representations of quantum gates
 */

class GateModels {
    constructor(scene) {
        this.scene = scene;
        this.gateMeshes = new Map();
        this.gateMaterials = new Map();
        this.initializeMaterials();
        this.createGateModels();
    }

    initializeMaterials() {
        // Base material for gates
        this.gateMaterials.set('base', new THREE.MeshPhongMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        }));

        // Control qubit material
        this.gateMaterials.set('control', new THREE.MeshPhongMaterial({
            color: 0xff6b6b,
            transparent: true,
            opacity: 0.9,
            shininess: 100
        }));

        // Target qubit material
        this.gateMaterials.set('target', new THREE.MeshPhongMaterial({
            color: 0x4ecdc4,
            transparent: true,
            opacity: 0.9,
            shininess: 100
        }));

        // Measurement material
        this.gateMaterials.set('measure', new THREE.MeshPhongMaterial({
            color: 0xffd93d,
            transparent: true,
            opacity: 0.9,
            shininess: 100
        }));

        // Text material
        this.gateMaterials.set('text', new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.9
        }));
    }

    createGateModels() {
        // Single qubit gates
        this.createXGate();
        this.createYGate();
        this.createZGate();
        this.createHGate();
        this.createSGate();
        this.createTGate();
        this.createRXGate();
        this.createRYGate();
        this.createRZGate();

        // Two qubit gates
        this.createCNOTGate();
        this.createCZGate();
        this.createSWAPGate();
        this.createCRXGate();

        // Measurement gates
        this.createMeasureGate();
        this.createBarrierGate();
    }

    createXGate() {
        const group = new THREE.Group();
        
        // Main gate body
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        // X symbol
        const textGeometry = this.createTextGeometry('X');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        // Glow effect
        const glowGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.05, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.3
        });
        const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
        glowMesh.position.set(0, 0, -0.02);
        group.add(glowMesh);
        
        this.gateMeshes.set('X', group);
    }

    createYGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('Y');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        this.gateMeshes.set('Y', group);
    }

    createZGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('Z');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        this.gateMeshes.set('Z', group);
    }

    createHGate() {
        const group = new THREE.Group();
        
        // Hadamard gate has a distinctive shape
        const geometry = new THREE.BoxGeometry(0.6, 0.1, 0.1);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('H');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        this.gateMeshes.set('H', group);
    }

    createSGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('S');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        this.gateMeshes.set('S', group);
    }

    createTGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('T');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        this.gateMeshes.set('T', group);
    }

    createRXGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('RX');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.08, 0.08, 0.08);
        group.add(textMesh);
        
        this.gateMeshes.set('RX', group);
    }

    createRYGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('RY');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.08, 0.08, 0.08);
        group.add(textMesh);
        
        this.gateMeshes.set('RY', group);
    }

    createRZGate() {
        const group = new THREE.Group();
        
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        const textGeometry = this.createTextGeometry('RZ');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, 0, 0.06);
        textMesh.scale.set(0.08, 0.08, 0.08);
        group.add(textMesh);
        
        this.gateMeshes.set('RZ', group);
    }

    createCNOTGate() {
        const group = new THREE.Group();
        
        // Control qubit (filled circle)
        const controlGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const controlMesh = new THREE.Mesh(controlGeometry, this.gateMaterials.get('control'));
        controlMesh.position.set(0, 0.3, 0);
        group.add(controlMesh);
        
        // Target qubit (plus symbol)
        const targetGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const targetMesh = new THREE.Mesh(targetGeometry, this.gateMaterials.get('target'));
        targetMesh.position.set(0, -0.3, 0);
        group.add(targetMesh);
        
        // Plus symbol
        const plusGeometry = this.createPlusGeometry();
        const plusMesh = new THREE.Mesh(plusGeometry, this.gateMaterials.get('text'));
        plusMesh.position.set(0, -0.3, 0.06);
        plusMesh.scale.set(0.1, 0.1, 0.1);
        group.add(plusMesh);
        
        // Connection line
        const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0.15, 0),
            new THREE.Vector3(0, -0.15, 0)
        ]);
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        group.add(line);
        
        this.gateMeshes.set('CNOT', group);
    }

    createCZGate() {
        const group = new THREE.Group();
        
        // Control qubit
        const controlGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const controlMesh = new THREE.Mesh(controlGeometry, this.gateMaterials.get('control'));
        controlMesh.position.set(0, 0.3, 0);
        group.add(controlMesh);
        
        // Target qubit
        const targetGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const targetMesh = new THREE.Mesh(targetGeometry, this.gateMaterials.get('target'));
        targetMesh.position.set(0, -0.3, 0);
        group.add(targetMesh);
        
        // Z symbol
        const textGeometry = this.createTextGeometry('Z');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, -0.3, 0.06);
        textMesh.scale.set(0.1, 0.1, 0.1);
        group.add(textMesh);
        
        // Connection line
        const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0.15, 0),
            new THREE.Vector3(0, -0.15, 0)
        ]);
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        group.add(line);
        
        this.gateMeshes.set('CZ', group);
    }

    createSWAPGate() {
        const group = new THREE.Group();
        
        // Two qubits with swap symbol
        const qubit1Geometry = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const qubit1Mesh = new THREE.Mesh(qubit1Geometry, this.gateMaterials.get('base'));
        qubit1Mesh.position.set(-0.2, 0, 0);
        group.add(qubit1Mesh);
        
        const qubit2Geometry = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const qubit2Mesh = new THREE.Mesh(qubit2Geometry, this.gateMaterials.get('base'));
        qubit2Mesh.position.set(0.2, 0, 0);
        group.add(qubit2Mesh);
        
        // Swap arrows
        const arrowGeometry = this.createSwapArrowGeometry();
        const arrowMesh = new THREE.Mesh(arrowGeometry, this.gateMaterials.get('text'));
        arrowMesh.position.set(0, 0, 0.06);
        arrowMesh.scale.set(0.1, 0.1, 0.1);
        group.add(arrowMesh);
        
        this.gateMeshes.set('SWAP', group);
    }

    createCRXGate() {
        const group = new THREE.Group();
        
        // Control qubit
        const controlGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const controlMesh = new THREE.Mesh(controlGeometry, this.gateMaterials.get('control'));
        controlMesh.position.set(0, 0.3, 0);
        group.add(controlMesh);
        
        // Target qubit
        const targetGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const targetMesh = new THREE.Mesh(targetGeometry, this.gateMaterials.get('target'));
        targetMesh.position.set(0, -0.3, 0);
        group.add(targetMesh);
        
        // RX symbol
        const textGeometry = this.createTextGeometry('RX');
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, -0.3, 0.06);
        textMesh.scale.set(0.08, 0.08, 0.08);
        group.add(textMesh);
        
        // Connection line
        const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0.15, 0),
            new THREE.Vector3(0, -0.15, 0)
        ]);
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        group.add(line);
        
        this.gateMeshes.set('CRX', group);
    }

    createMeasureGate() {
        const group = new THREE.Group();
        
        // Measurement gate has a distinctive shape
        const geometry = new THREE.BoxGeometry(0.4, 0.1, 0.1);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('measure'));
        group.add(mesh);
        
        // Measurement symbol
        const measureGeometry = this.createMeasureSymbolGeometry();
        const measureMesh = new THREE.Mesh(measureGeometry, this.gateMaterials.get('text'));
        measureMesh.position.set(0, 0, 0.06);
        measureMesh.scale.set(0.1, 0.1, 0.1);
        group.add(measureMesh);
        
        this.gateMeshes.set('MEASURE', group);
    }

    createBarrierGate() {
        const group = new THREE.Group();
        
        // Barrier is a vertical line
        const geometry = new THREE.BoxGeometry(0.05, 0.8, 0.05);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('base'));
        group.add(mesh);
        
        this.gateMeshes.set('BARRIER', group);
    }

    createTextGeometry(text) {
        // Simple text geometry using basic shapes
        const group = new THREE.Group();
        
        // This is a simplified approach - in production, you'd use a proper text loader
        const geometry = new THREE.PlaneGeometry(1, 1);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);
        
        return group;
    }

    createPlusGeometry() {
        const group = new THREE.Group();
        
        // Horizontal line
        const hGeometry = new THREE.BoxGeometry(0.6, 0.1, 0.1);
        const hMesh = new THREE.Mesh(hGeometry, this.gateMaterials.get('text'));
        group.add(hMesh);
        
        // Vertical line
        const vGeometry = new THREE.BoxGeometry(0.1, 0.6, 0.1);
        const vMesh = new THREE.Mesh(vGeometry, this.gateMaterials.get('text'));
        group.add(vMesh);
        
        return group;
    }

    createSwapArrowGeometry() {
        const group = new THREE.Group();
        
        // Create swap arrows using basic shapes
        const arrowGeometry = new THREE.ConeGeometry(0.1, 0.3, 3);
        const arrow1 = new THREE.Mesh(arrowGeometry, this.gateMaterials.get('text'));
        arrow1.position.set(-0.2, 0, 0);
        arrow1.rotation.z = Math.PI / 2;
        group.add(arrow1);
        
        const arrow2 = new THREE.Mesh(arrowGeometry, this.gateMaterials.get('text'));
        arrow2.position.set(0.2, 0, 0);
        arrow2.rotation.z = -Math.PI / 2;
        group.add(arrow2);
        
        return group;
    }

    createMeasureSymbolGeometry() {
        const group = new THREE.Group();
        
        // Create a simple measurement symbol
        const geometry = new THREE.BoxGeometry(0.3, 0.1, 0.1);
        const mesh = new THREE.Mesh(geometry, this.gateMaterials.get('text'));
        group.add(mesh);
        
        return group;
    }

    getGateModel(gateType) {
        return this.gateMeshes.get(gateType);
    }

    cloneGateModel(gateType) {
        const original = this.gateMeshes.get(gateType);
        if (original) {
            return original.clone();
        }
        return null;
    }

    // Animate gate application
    animateGateApplication(gateMesh, duration = 1000) {
        const startScale = gateMesh.scale.clone();
        const targetScale = startScale.clone().multiplyScalar(1.2);
        
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Smooth easing
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            gateMesh.scale.lerpVectors(startScale, targetScale, easeProgress);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Return to original scale
                gateMesh.scale.copy(startScale);
            }
        };
        
        animate();
    }

    // Create qubit representation
    createQubitMesh(index) {
        const group = new THREE.Group();
        
        // Qubit sphere
        const geometry = new THREE.SphereGeometry(0.1, 16, 16);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.8,
            emissive: 0x001122
        });
        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);
        
        // Qubit label
        const textGeometry = this.createTextGeometry(index.toString());
        const textMesh = new THREE.Mesh(textGeometry, this.gateMaterials.get('text'));
        textMesh.position.set(0, -0.2, 0);
        textMesh.scale.set(0.05, 0.05, 0.05);
        group.add(textMesh);
        
        // Glow effect
        const glowGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.3
        });
        const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
        group.add(glowMesh);
        
        return group;
    }
}

// Export for use in other modules
window.GateModels = GateModels;