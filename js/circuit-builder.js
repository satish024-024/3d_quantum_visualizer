/**
 * Circuit Builder
 * Handles drag-and-drop circuit construction and management
 */

class CircuitBuilder {
    constructor(scene, quantumSimulator) {
        this.scene = scene;
        this.quantumSimulator = quantumSimulator;
        this.circuit = [];
        this.qubits = 3;
        this.qubitMeshes = [];
        this.gateInstances = [];
        this.isDragging = false;
        this.dragOffset = new THREE.Vector3();
        this.selectedGate = null;
        this.circuitDepth = 0;
        
        this.initializeQubits();
        this.setupEventListeners();
    }

    initializeQubits() {
        // Clear existing qubits
        this.qubitMeshes.forEach(mesh => this.scene.remove(mesh));
        this.qubitMeshes = [];
        
        // Create qubit representations
        for (let i = 0; i < this.qubits; i++) {
            const qubitMesh = this.createQubitMesh(i);
            qubitMesh.position.set(0, i * 0.6 - (this.qubits - 1) * 0.3, 0);
            this.scene.add(qubitMesh);
            this.qubitMeshes.push(qubitMesh);
        }
    }

    createQubitMesh(index) {
        const group = new THREE.Group();
        
        // Qubit sphere
        const geometry = new THREE.SphereGeometry(0.08, 16, 16);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.8,
            emissive: 0x001122
        });
        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);
        
        // Qubit label
        const textGeometry = new THREE.PlaneGeometry(0.2, 0.1);
        const textMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        const textMesh = new THREE.Mesh(textGeometry, textMaterial);
        textMesh.position.set(-0.3, 0, 0.1);
        group.add(textMesh);
        
        // Qubit line
        const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-2, 0, 0),
            new THREE.Vector3(2, 0, 0)
        ]);
        const lineMaterial = new THREE.LineBasicMaterial({ 
            color: 0x00d4ff, 
            transparent: true,
            opacity: 0.5
        });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        group.add(line);
        
        // Store qubit index
        group.userData = { type: 'qubit', index: index };
        
        return group;
    }

    setupEventListeners() {
        // Gate palette drag events
        const gateItems = document.querySelectorAll('.gate-item');
        gateItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.dataset.gate);
                this.selectedGate = item.dataset.gate;
            });
        });

        // Canvas drop events
        const canvas = document.getElementById('quantumCanvas');
        canvas.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        canvas.addEventListener('drop', (e) => {
            e.preventDefault();
            const gateType = e.dataTransfer.getData('text/plain');
            if (gateType) {
                this.addGateToCircuit(gateType, e);
            }
        });

        // Mouse events for 3D interaction
        canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
    }

    addGateToCircuit(gateType, event) {
        // Get mouse position relative to canvas
        const canvas = document.getElementById('quantumCanvas');
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        
        // Convert to 3D coordinates (simplified)
        const x = (mouseX / rect.width) * 4 - 2;
        const y = -(mouseY / rect.height) * 3 + 1.5;
        
        // Determine which qubit this gate should be placed on
        const qubitIndex = this.getNearestQubit(y);
        const depth = this.getNextDepth(qubitIndex);
        
        // Create gate instance
        const gateInstance = this.createGateInstance(gateType, qubitIndex, depth);
        if (gateInstance) {
            this.circuit.push(gateInstance);
            this.scene.add(gateInstance.mesh);
            this.updateCircuitDepth();
            this.updateCircuitInfo();
        }
    }

    getNearestQubit(y) {
        // Find the closest qubit to the Y position
        let nearestIndex = 0;
        let minDistance = Infinity;
        
        for (let i = 0; i < this.qubits; i++) {
            const qubitY = i * 0.6 - (this.qubits - 1) * 0.3;
            const distance = Math.abs(y - qubitY);
            if (distance < minDistance) {
                minDistance = distance;
                nearestIndex = i;
            }
        }
        
        return nearestIndex;
    }

    getNextDepth(qubitIndex) {
        // Find the next available depth for this qubit
        let maxDepth = -1;
        
        this.circuit.forEach(gate => {
            if (gate.qubitIndex === qubitIndex || 
                (gate.controlQubit === qubitIndex) ||
                (gate.targetQubit === qubitIndex)) {
                maxDepth = Math.max(maxDepth, gate.depth);
            }
        });
        
        return maxDepth + 1;
    }

    createGateInstance(gateType, qubitIndex, depth) {
        const gateModels = new GateModels(this.scene);
        const gateMesh = gateModels.cloneGateModel(gateType);
        
        if (!gateMesh) {
            console.error(`Gate model not found: ${gateType}`);
            return null;
        }
        
        // Position the gate
        const x = depth * 0.8 - 1;
        const y = qubitIndex * 0.6 - (this.qubits - 1) * 0.3;
        gateMesh.position.set(x, y, 0);
        
        // Store gate information
        const gateInstance = {
            type: gateType,
            qubitIndex: qubitIndex,
            depth: depth,
            mesh: gateMesh,
            parameters: {}
        };
        
        // Handle two-qubit gates
        if (this.isTwoQubitGate(gateType)) {
            gateInstance.controlQubit = qubitIndex;
            gateInstance.targetQubit = this.getTargetQubit(qubitIndex);
        }
        
        // Make gate interactive
        gateMesh.userData = { 
            type: 'gate', 
            gateInstance: gateInstance 
        };
        
        return gateInstance;
    }

    isTwoQubitGate(gateType) {
        const twoQubitGates = ['CNOT', 'CZ', 'SWAP', 'CRX', 'CRY', 'CRZ'];
        return twoQubitGates.includes(gateType);
    }

    getTargetQubit(controlQubit) {
        // For two-qubit gates, find the nearest target qubit
        if (controlQubit === 0) return 1;
        if (controlQubit === this.qubits - 1) return this.qubits - 2;
        return controlQubit + 1;
    }

    onMouseDown(event) {
        const canvas = document.getElementById('quantumCanvas');
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        
        // Convert to normalized device coordinates
        const x = (mouseX / rect.width) * 2 - 1;
        const y = -(mouseY / rect.height) * 2 + 1;
        
        // Raycast to find clicked object
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(x, y), this.camera);
        
        const intersects = raycaster.intersectObjects(this.scene.children, true);
        
        if (intersects.length > 0) {
            const object = intersects[0].object;
            if (object.userData.type === 'gate') {
                this.isDragging = true;
                this.draggedGate = object.userData.gateInstance;
                this.dragOffset.copy(intersects[0].point).sub(object.position);
            }
        }
    }

    onMouseMove(event) {
        if (!this.isDragging || !this.draggedGate) return;
        
        const canvas = document.getElementById('quantumCanvas');
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        
        // Convert to 3D coordinates
        const x = (mouseX / rect.width) * 4 - 2;
        const y = -(mouseY / rect.height) * 3 + 1.5;
        
        // Update gate position
        this.draggedGate.mesh.position.set(x, y, 0);
        
        // Snap to qubit line
        const nearestQubit = this.getNearestQubit(y);
        this.draggedGate.mesh.position.y = nearestQubit * 0.6 - (this.qubits - 1) * 0.3;
    }

    onMouseUp(event) {
        if (this.isDragging && this.draggedGate) {
            // Snap to grid
            const x = Math.round(this.draggedGate.mesh.position.x / 0.8) * 0.8;
            const y = this.draggedGate.mesh.position.y;
            
            this.draggedGate.mesh.position.x = x;
            this.draggedGate.depth = Math.round((x + 1) / 0.8);
            
            // Update qubit index
            const qubitIndex = this.getNearestQubit(y);
            this.draggedGate.qubitIndex = qubitIndex;
            
            this.isDragging = false;
            this.draggedGate = null;
        }
    }

    updateCircuitDepth() {
        let maxDepth = 0;
        this.circuit.forEach(gate => {
            maxDepth = Math.max(maxDepth, gate.depth);
        });
        this.circuitDepth = maxDepth + 1;
    }

    updateCircuitInfo() {
        document.getElementById('qubitCount').textContent = this.qubits;
        document.getElementById('circuitDepth').textContent = this.circuitDepth;
        document.getElementById('gateCount').textContent = this.circuit.length;
    }

    clearCircuit() {
        // Remove all gates from scene
        this.circuit.forEach(gate => {
            this.scene.remove(gate.mesh);
        });
        
        this.circuit = [];
        this.gateInstances = [];
        this.circuitDepth = 0;
        this.updateCircuitInfo();
        
        // Reset quantum simulator
        this.quantumSimulator.reset();
    }

    addQubit() {
        if (this.qubits < 10) { // Limit to 10 qubits for performance
            this.qubits++;
            this.quantumSimulator.addQubit();
            this.initializeQubits();
            this.updateCircuitInfo();
        }
    }

    removeQubit() {
        if (this.qubits > 1) {
            // Remove gates on the last qubit
            this.circuit = this.circuit.filter(gate => {
                if (gate.qubitIndex === this.qubits - 1) {
                    this.scene.remove(gate.mesh);
                    return false;
                }
                return true;
            });
            
            this.qubits--;
            this.quantumSimulator.removeQubit();
            this.initializeQubits();
            this.updateCircuitInfo();
        }
    }

    // Execute circuit step by step
    executeCircuit() {
        // Sort circuit by depth
        const sortedCircuit = [...this.circuit].sort((a, b) => a.depth - b.depth);
        
        // Execute each gate
        sortedCircuit.forEach((gate, index) => {
            setTimeout(() => {
                this.executeGate(gate);
            }, index * 500); // 500ms delay between gates
        });
    }

    executeGate(gate) {
        try {
            // Apply gate to quantum simulator
            this.quantumSimulator.applyGate(gate.type, gate.qubitIndex, gate.parameters);
            
            // Animate gate
            this.animateGateExecution(gate);
            
            // Update visualizations
            this.updateVisualizations();
            
        } catch (error) {
            console.error('Error executing gate:', error);
        }
    }

    animateGateExecution(gate) {
        // Animate gate mesh
        const gateModels = new GateModels(this.scene);
        gateModels.animateGateApplication(gate.mesh);
        
        // Animate qubit
        const qubitMesh = this.qubitMeshes[gate.qubitIndex];
        if (qubitMesh) {
            const originalScale = qubitMesh.scale.clone();
            qubitMesh.scale.multiplyScalar(1.5);
            
            setTimeout(() => {
                qubitMesh.scale.copy(originalScale);
            }, 300);
        }
    }

    updateVisualizations() {
        // Update Bloch sphere
        if (window.blochSphere) {
            const blochCoords = this.quantumSimulator.getBlochCoordinates(0);
            window.blochSphere.animateToState(blochCoords, 500);
        }
        
        // Update state vector display
        const stateVectorString = this.quantumSimulator.getStateVectorString();
        document.getElementById('stateVectorDisplay').textContent = stateVectorString;
        
        // Update statistics
        const entanglement = this.quantumSimulator.calculateEntanglement();
        document.getElementById('entanglement').textContent = entanglement.toFixed(3);
    }

    // Save circuit to JSON
    saveCircuit() {
        const circuitData = {
            qubits: this.qubits,
            gates: this.circuit.map(gate => ({
                type: gate.type,
                qubitIndex: gate.qubitIndex,
                depth: gate.depth,
                parameters: gate.parameters,
                controlQubit: gate.controlQubit,
                targetQubit: gate.targetQubit
            }))
        };
        
        const dataStr = JSON.stringify(circuitData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'quantum_circuit.json';
        link.click();
    }

    // Load circuit from JSON
    loadCircuit(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const circuitData = JSON.parse(e.target.result);
                this.loadCircuitData(circuitData);
            } catch (error) {
                console.error('Error loading circuit:', error);
                alert('Error loading circuit file');
            }
        };
        reader.readAsText(file);
    }

    loadCircuitData(circuitData) {
        // Clear existing circuit
        this.clearCircuit();
        
        // Set qubits
        this.qubits = circuitData.qubits;
        this.quantumSimulator.qubits = this.qubits;
        this.quantumSimulator.stateVector = this.quantumSimulator.initializeStateVector();
        
        // Recreate qubits
        this.initializeQubits();
        
        // Add gates
        circuitData.gates.forEach(gateData => {
            const gateInstance = this.createGateInstance(
                gateData.type, 
                gateData.qubitIndex, 
                gateData.depth
            );
            
            if (gateInstance) {
                gateInstance.parameters = gateData.parameters || {};
                gateInstance.controlQubit = gateData.controlQubit;
                gateInstance.targetQubit = gateData.targetQubit;
                
                this.circuit.push(gateInstance);
                this.scene.add(gateInstance.mesh);
            }
        });
        
        this.updateCircuitDepth();
        this.updateCircuitInfo();
    }
}

// Export for use in other modules
window.CircuitBuilder = CircuitBuilder;