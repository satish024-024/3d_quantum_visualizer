/**
 * Quantum Circuit Simulator
 * Handles quantum state calculations and circuit execution
 */

class QuantumSimulator {
    constructor() {
        this.qubits = 3;
        this.stateVector = this.initializeStateVector();
        this.gates = new Map();
        this.measurementResults = [];
        this.initializeGates();
    }

    initializeStateVector() {
        // Initialize |000⟩ state
        const state = new Array(Math.pow(2, this.qubits)).fill(0);
        state[0] = 1; // |000⟩ = [1, 0, 0, 0, 0, 0, 0, 0]
        return state;
    }

    initializeGates() {
        // Single qubit gates
        this.gates.set('X', this.createXGate());
        this.gates.set('Y', this.createYGate());
        this.gates.set('Z', this.createZGate());
        this.gates.set('H', this.createHGate());
        this.gates.set('S', this.createSGate());
        this.gates.set('T', this.createTGate());
        this.gates.set('RX', this.createRXGate());
        this.gates.set('RY', this.createRYGate());
        this.gates.set('RZ', this.createRZGate());

        // Two qubit gates
        this.gates.set('CNOT', this.createCNOTGate());
        this.gates.set('CZ', this.createCZGate());
        this.gates.set('SWAP', this.createSWAPGate());
        this.gates.set('CRX', this.createCRXGate());
    }

    // Single qubit gate matrices
    createXGate() {
        return [
            [0, 1],
            [1, 0]
        ];
    }

    createYGate() {
        return [
            [0, -1i],
            [1i, 0]
        ];
    }

    createZGate() {
        return [
            [1, 0],
            [0, -1]
        ];
    }

    createHGate() {
        const sqrt2 = 1 / Math.sqrt(2);
        return [
            [sqrt2, sqrt2],
            [sqrt2, -sqrt2]
        ];
    }

    createSGate() {
        return [
            [1, 0],
            [0, 1i]
        ];
    }

    createTGate() {
        return [
            [1, 0],
            [0, Math.exp(1i * Math.PI / 4)]
        ];
    }

    createRXGate(angle = Math.PI / 2) {
        const cos = Math.cos(angle / 2);
        const sin = Math.sin(angle / 2);
        return [
            [cos, -1i * sin],
            [-1i * sin, cos]
        ];
    }

    createRYGate(angle = Math.PI / 2) {
        const cos = Math.cos(angle / 2);
        const sin = Math.sin(angle / 2);
        return [
            [cos, -sin],
            [sin, cos]
        ];
    }

    createRZGate(angle = Math.PI / 2) {
        return [
            [Math.exp(-1i * angle / 2), 0],
            [0, Math.exp(1i * angle / 2)]
        ];
    }

    // Two qubit gate matrices
    createCNOTGate() {
        return [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 0, 1],
            [0, 0, 1, 0]
        ];
    }

    createCZGate() {
        return [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, -1]
        ];
    }

    createSWAPGate() {
        return [
            [1, 0, 0, 0],
            [0, 0, 1, 0],
            [0, 1, 0, 0],
            [0, 0, 0, 1]
        ];
    }

    createCRXGate(angle = Math.PI / 2) {
        const cos = Math.cos(angle / 2);
        const sin = Math.sin(angle / 2);
        return [
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, cos, -1i * sin],
            [0, 0, -1i * sin, cos]
        ];
    }

    // Apply gate to quantum state
    applyGate(gateName, qubitIndex, parameters = {}) {
        const gate = this.gates.get(gateName);
        if (!gate) {
            throw new Error(`Unknown gate: ${gateName}`);
        }

        if (gateName.includes('R') && parameters.angle) {
            // For rotation gates, create matrix with specific angle
            const angle = parameters.angle;
            if (gateName === 'RX') {
                this.applyGateMatrix(this.createRXGate(angle), qubitIndex);
            } else if (gateName === 'RY') {
                this.applyGateMatrix(this.createRYGate(angle), qubitIndex);
            } else if (gateName === 'RZ') {
                this.applyGateMatrix(this.createRZGate(angle), qubitIndex);
            } else if (gateName === 'CRX') {
                this.applyTwoQubitGate(this.createCRXGate(angle), qubitIndex, parameters.controlQubit);
            }
        } else if (gateName === 'CNOT' || gateName === 'CZ' || gateName === 'SWAP') {
            this.applyTwoQubitGate(gate, qubitIndex, parameters.controlQubit);
        } else {
            this.applyGateMatrix(gate, qubitIndex);
        }
    }

    applyGateMatrix(gateMatrix, qubitIndex) {
        const newState = new Array(this.stateVector.length).fill(0);
        
        for (let i = 0; i < this.stateVector.length; i++) {
            if (Math.abs(this.stateVector[i]) > 1e-10) {
                const binary = i.toString(2).padStart(this.qubits, '0');
                const targetBit = binary[this.qubits - 1 - qubitIndex];
                
                for (let j = 0; j < gateMatrix.length; j++) {
                    const newBinary = binary.split('');
                    newBinary[this.qubits - 1 - qubitIndex] = j.toString();
                    const newIndex = parseInt(newBinary.join(''), 2);
                    
                    newState[newIndex] += this.stateVector[i] * gateMatrix[j][parseInt(targetBit)];
                }
            }
        }
        
        this.stateVector = newState;
    }

    applyTwoQubitGate(gateMatrix, targetQubit, controlQubit) {
        const newState = new Array(this.stateVector.length).fill(0);
        
        for (let i = 0; i < this.stateVector.length; i++) {
            if (Math.abs(this.stateVector[i]) > 1e-10) {
                const binary = i.toString(2).padStart(this.qubits, '0');
                const controlBit = binary[this.qubits - 1 - controlQubit];
                const targetBit = binary[this.qubits - 1 - targetQubit];
                
                if (controlBit === '1') {
                    // Apply gate when control qubit is |1⟩
                    for (let j = 0; j < gateMatrix.length; j++) {
                        const newBinary = binary.split('');
                        newBinary[this.qubits - 1 - targetQubit] = (j % 2).toString();
                        const newIndex = parseInt(newBinary.join(''), 2);
                        
                        newState[newIndex] += this.stateVector[i] * gateMatrix[j][parseInt(targetBit)];
                    }
                } else {
                    // Control qubit is |0⟩, state unchanged
                    newState[i] += this.stateVector[i];
                }
            }
        }
        
        this.stateVector = newState;
    }

    // Measure quantum state
    measure() {
        const probabilities = this.stateVector.map(amplitude => 
            Math.pow(Math.abs(amplitude), 2)
        );
        
        const random = Math.random();
        let cumulative = 0;
        let result = 0;
        
        for (let i = 0; i < probabilities.length; i++) {
            cumulative += probabilities[i];
            if (random <= cumulative) {
                result = i;
                break;
            }
        }
        
        // Collapse state vector
        this.stateVector = new Array(this.stateVector.length).fill(0);
        this.stateVector[result] = 1;
        
        return {
            result: result.toString(2).padStart(this.qubits, '0'),
            probabilities: probabilities
        };
    }

    // Get Bloch sphere coordinates for a qubit
    getBlochCoordinates(qubitIndex) {
        if (this.qubits === 1) {
            // Single qubit case
            const alpha = this.stateVector[0];
            const beta = this.stateVector[1];
            
            const x = 2 * (alpha.real * beta.real + alpha.imag * beta.imag);
            const y = 2 * (alpha.imag * beta.real - alpha.real * beta.imag);
            const z = Math.pow(Math.abs(alpha), 2) - Math.pow(Math.abs(beta), 2);
            
            return { x, y, z };
        } else {
            // Multi-qubit case - trace out other qubits
            const tracedState = this.traceOutQubits(qubitIndex);
            return this.getBlochCoordinates(0); // Recursive call for single qubit
        }
    }

    traceOutQubits(keepQubit) {
        // Simplified tracing - in practice, this would be more complex
        const tracedState = [0, 0];
        
        for (let i = 0; i < this.stateVector.length; i++) {
            const binary = i.toString(2).padStart(this.qubits, '0');
            const keepBit = binary[this.qubits - 1 - keepQubit];
            const index = parseInt(keepBit);
            
            tracedState[index] += this.stateVector[i];
        }
        
        return tracedState;
    }

    // Calculate entanglement measure
    calculateEntanglement() {
        // Simplified entanglement calculation
        const probabilities = this.stateVector.map(amp => Math.pow(Math.abs(amp), 2));
        const entropy = -probabilities.reduce((sum, p) => {
            return sum + (p > 1e-10 ? p * Math.log2(p) : 0);
        }, 0);
        
        return Math.min(entropy, this.qubits);
    }

    // Calculate fidelity with target state
    calculateFidelity(targetState) {
        let fidelity = 0;
        for (let i = 0; i < this.stateVector.length; i++) {
            fidelity += this.stateVector[i] * Math.conj(targetState[i]);
        }
        return Math.pow(Math.abs(fidelity), 2);
    }

    // Reset to initial state
    reset() {
        this.stateVector = this.initializeStateVector();
        this.measurementResults = [];
    }

    // Add qubit
    addQubit() {
        this.qubits++;
        const newState = new Array(Math.pow(2, this.qubits)).fill(0);
        
        // Copy existing state to new state
        for (let i = 0; i < this.stateVector.length; i++) {
            newState[i] = this.stateVector[i];
        }
        
        this.stateVector = newState;
    }

    // Remove qubit
    removeQubit() {
        if (this.qubits > 1) {
            this.qubits--;
            const newState = new Array(Math.pow(2, this.qubits)).fill(0);
            
            // Trace out the last qubit
            for (let i = 0; i < newState.length; i++) {
                newState[i] = this.stateVector[i] + this.stateVector[i + newState.length];
            }
            
            this.stateVector = newState;
        }
    }

    // Get state vector as string
    getStateVectorString() {
        let result = '';
        for (let i = 0; i < this.stateVector.length; i++) {
            const amplitude = this.stateVector[i];
            const binary = i.toString(2).padStart(this.qubits, '0');
            const real = amplitude.real || amplitude;
            const imag = amplitude.imag || 0;
            
            if (Math.abs(real) > 1e-6 || Math.abs(imag) > 1e-6) {
                let term = '';
                if (Math.abs(real) > 1e-6) {
                    term += real.toFixed(3);
                }
                if (Math.abs(imag) > 1e-6) {
                    if (term && imag > 0) term += '+';
                    term += imag.toFixed(3) + 'i';
                }
                result += `(${term})|${binary}⟩ + `;
            }
        }
        
        return result.slice(0, -3) || '0';
    }
}

// Export for use in other modules
window.QuantumSimulator = QuantumSimulator;