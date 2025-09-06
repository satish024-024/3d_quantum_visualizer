/**
 * Main Application Controller
 * Orchestrates all components and handles user interactions
 */

class QuantumCircuitApp {
    constructor() {
        this.visualization = null;
        this.quantumSimulator = null;
        this.circuitBuilder = null;
        this.blochSphere = null;
        this.ibmIntegration = null;
        
        this.isRunning = false;
        this.currentStep = 0;
        this.circuitSteps = [];
        
        this.initialize();
    }

    initialize() {
        // Initialize main visualization
        this.visualization = new QuantumVisualization();
        
        // Get references to components
        this.quantumSimulator = this.visualization.quantumSimulator;
        this.circuitBuilder = this.visualization.circuitBuilder;
        this.blochSphere = this.visualization.blochSphere;
        this.ibmIntegration = this.visualization.ibmIntegration;
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize UI
        this.initializeUI();
        
        // Add quantum effects
        this.visualization.addQuantumParticles();
        this.visualization.addQuantumField();
        
        console.log('Quantum Circuit Visualizer initialized');
    }

    setupEventListeners() {
        // Circuit controls
        document.getElementById('runCircuit').addEventListener('click', () => this.runCircuit());
        document.getElementById('clearCircuit').addEventListener('click', () => this.clearCircuit());
        document.getElementById('saveCircuit').addEventListener('click', () => this.saveCircuit());
        document.getElementById('loadCircuit').addEventListener('click', () => this.loadCircuit());
        
        // Camera controls
        document.getElementById('resetCamera').addEventListener('click', () => this.resetCamera());
        document.getElementById('toggleAnimation').addEventListener('click', () => this.toggleAnimation());
        
        // Settings
        document.getElementById('settingsBtn').addEventListener('click', () => this.openSettings());
        document.getElementById('closeSettings').addEventListener('click', () => this.closeSettings());
        
        // Sidebar controls
        document.getElementById('collapseGates').addEventListener('click', () => this.toggleSidebar('left'));
        document.getElementById('collapseResults').addEventListener('click', () => this.toggleSidebar('right'));
        
        // Timeline controls
        document.getElementById('stepBack').addEventListener('click', () => this.stepBack());
        document.getElementById('playPause').addEventListener('click', () => this.togglePlayPause());
        document.getElementById('stepForward').addEventListener('click', () => this.stepForward());
        document.getElementById('timelineSlider').addEventListener('input', (e) => this.seekTimeline(e.target.value));
        
        // Device selection
        document.getElementById('deviceSelect').addEventListener('change', (e) => this.changeDevice(e.target.value));
        
        // Settings form
        document.getElementById('apiToken').addEventListener('input', (e) => this.updateAPIToken(e.target.value));
        document.getElementById('animationSpeed').addEventListener('input', (e) => this.updateAnimationSpeed(e.target.value));
        document.getElementById('showBlochSpheres').addEventListener('change', (e) => this.toggleBlochSpheres(e.target.checked));
        
        // File input for loading circuits
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.json';
        fileInput.style.display = 'none';
        fileInput.addEventListener('change', (e) => this.handleFileLoad(e));
        document.body.appendChild(fileInput);
        this.fileInput = fileInput;
    }

    initializeUI() {
        // Update initial circuit info
        this.updateCircuitInfo();
        
        // Initialize timeline
        this.updateTimeline();
        
        // Load saved settings
        this.loadSettings();
    }

    async runCircuit() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.showLoading(true);
        
        try {
            const device = document.getElementById('deviceSelect').value;
            
            if (device === 'simulator') {
                // Run on local simulator
                await this.runLocalSimulation();
            } else {
                // Run on IBM Quantum
                await this.runIBMQuantum(device);
            }
        } catch (error) {
            console.error('Circuit execution failed:', error);
            this.showError('Circuit execution failed: ' + error.message);
        } finally {
            this.isRunning = false;
            this.showLoading(false);
        }
    }

    async runLocalSimulation() {
        // Reset simulator
        this.quantumSimulator.reset();
        
        // Execute circuit step by step
        const sortedCircuit = [...this.circuitBuilder.circuit].sort((a, b) => a.depth - b.depth);
        
        for (let i = 0; i < sortedCircuit.length; i++) {
            const gate = sortedCircuit[i];
            
            // Execute gate
            this.circuitBuilder.executeGate(gate);
            
            // Update timeline
            this.currentStep = i + 1;
            this.updateTimeline();
            
            // Wait for animation
            await this.delay(500);
        }
        
        // Final measurement
        const result = this.quantumSimulator.measure();
        this.displayResults(result);
    }

    async runIBMQuantum(device) {
        if (!this.ibmIntegration.isConnected) {
            throw new Error('Not connected to IBM Quantum. Please configure API token in settings.');
        }
        
        // Convert circuit to IBM format
        const circuitData = {
            qubits: this.circuitBuilder.qubits,
            gates: this.circuitBuilder.circuit.map(gate => ({
                type: gate.type,
                qubitIndex: gate.qubitIndex,
                depth: gate.depth,
                parameters: gate.parameters,
                controlQubit: gate.controlQubit,
                targetQubit: gate.targetQubit
            }))
        };
        
        // Execute on IBM Quantum
        const job = await this.ibmIntegration.executeCircuit(circuitData, device);
        
        // Monitor job progress
        this.monitorIBMJob(job);
    }

    async monitorIBMJob(job) {
        const jobId = job.job_id();
        
        try {
            // Check job status periodically
            const checkStatus = async () => {
                const status = await job.status();
                
                if (status.name === 'DONE') {
                    const result = await job.result();
                    this.displayIBMResults(result);
                } else if (status.name === 'ERROR') {
                    throw new Error('Job failed');
                } else {
                    // Still running, check again
                    setTimeout(checkStatus, 2000);
                }
            };
            
            checkStatus();
        } catch (error) {
            console.error('Job monitoring failed:', error);
            this.showError('Job monitoring failed: ' + error.message);
        }
    }

    displayResults(result) {
        // Update histogram
        this.updateHistogram(result.probabilities);
        
        // Update statistics
        this.updateStatistics(result);
        
        // Update Bloch sphere
        const blochCoords = this.quantumSimulator.getBlochCoordinates(0);
        this.blochSphere.animateToState(blochCoords, 1000);
    }

    displayIBMResults(result) {
        const counts = result.get_counts();
        
        // Convert counts to probabilities
        const totalShots = Object.values(counts).reduce((sum, count) => sum + count, 0);
        const probabilities = Object.entries(counts).map(([state, count]) => ({
            state,
            probability: count / totalShots
        }));
        
        // Update histogram
        this.updateHistogram(probabilities);
        
        // Update statistics
        this.updateStatistics({ probabilities });
    }

    updateHistogram(probabilities) {
        const canvas = document.getElementById('resultsHistogram');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw bars
        const barWidth = width / probabilities.length;
        probabilities.forEach((prob, index) => {
            const barHeight = prob.probability * height * 0.8;
            const x = index * barWidth;
            const y = height - barHeight;
            
            // Draw bar
            ctx.fillStyle = `hsl(${index * 360 / probabilities.length}, 70%, 50%)`;
            ctx.fillRect(x, y, barWidth - 2, barHeight);
            
            // Draw label
            ctx.fillStyle = '#ffffff';
            ctx.font = '10px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(prob.state || index.toString(), x + barWidth / 2, height - 5);
        });
    }

    updateStatistics(result) {
        // Calculate fidelity
        const fidelity = this.quantumSimulator.calculateFidelity([1, 0, 0, 0, 0, 0, 0, 0]);
        document.getElementById('fidelity').textContent = fidelity.toFixed(3);
        
        // Calculate entanglement
        const entanglement = this.quantumSimulator.calculateEntanglement();
        document.getElementById('entanglement').textContent = entanglement.toFixed(3);
    }

    clearCircuit() {
        this.circuitBuilder.clearCircuit();
        this.currentStep = 0;
        this.updateTimeline();
        this.resetVisualizations();
    }

    resetVisualizations() {
        // Reset Bloch sphere
        this.blochSphere.updateState(0, 0, 1);
        
        // Clear histogram
        const canvas = document.getElementById('resultsHistogram');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        
        // Reset statistics
        document.getElementById('fidelity').textContent = '-';
        document.getElementById('entanglement').textContent = '-';
    }

    saveCircuit() {
        this.circuitBuilder.saveCircuit();
    }

    loadCircuit() {
        this.fileInput.click();
    }

    handleFileLoad(event) {
        const file = event.target.files[0];
        if (file) {
            this.circuitBuilder.loadCircuit(file);
            this.updateTimeline();
        }
    }

    resetCamera() {
        this.visualization.resetCamera();
    }

    toggleAnimation() {
        this.visualization.toggleAnimation();
    }

    openSettings() {
        document.getElementById('settingsModal').classList.add('active');
    }

    closeSettings() {
        document.getElementById('settingsModal').classList.remove('active');
        this.saveSettings();
    }

    toggleSidebar(side) {
        const sidebar = document.querySelector(`.${side}-sidebar`);
        sidebar.classList.toggle('collapsed');
    }

    stepBack() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.updateTimeline();
            this.seekToStep(this.currentStep);
        }
    }

    stepForward() {
        if (this.currentStep < this.circuitSteps.length) {
            this.currentStep++;
            this.updateTimeline();
            this.seekToStep(this.currentStep);
        }
    }

    togglePlayPause() {
        // Toggle circuit execution
        const button = document.getElementById('playPause');
        const icon = button.querySelector('i');
        
        if (this.isRunning) {
            this.isRunning = false;
            icon.className = 'fas fa-play';
        } else {
            this.isRunning = true;
            icon.className = 'fas fa-pause';
            this.runCircuit();
        }
    }

    seekTimeline(value) {
        const step = Math.floor((value / 100) * this.circuitSteps.length);
        this.currentStep = step;
        this.updateTimeline();
        this.seekToStep(step);
    }

    seekToStep(step) {
        // Reset simulator to initial state
        this.quantumSimulator.reset();
        
        // Execute up to the specified step
        const sortedCircuit = [...this.circuitBuilder.circuit].sort((a, b) => a.depth - b.depth);
        for (let i = 0; i < step; i++) {
            if (sortedCircuit[i]) {
                this.quantumSimulator.applyGate(
                    sortedCircuit[i].type,
                    sortedCircuit[i].qubitIndex,
                    sortedCircuit[i].parameters
                );
            }
        }
        
        // Update visualizations
        this.updateVisualizations();
    }

    updateVisualizations() {
        // Update Bloch sphere
        const blochCoords = this.quantumSimulator.getBlochCoordinates(0);
        this.blochSphere.updateState(blochCoords.x, blochCoords.y, blochCoords.z);
        
        // Update state vector
        const stateVectorString = this.quantumSimulator.getStateVectorString();
        document.getElementById('stateVectorDisplay').textContent = stateVectorString;
    }

    changeDevice(device) {
        console.log('Device changed to:', device);
        // Update UI based on device selection
    }

    updateAPIToken(token) {
        this.ibmIntegration.apiToken = token;
    }

    updateAnimationSpeed(speed) {
        this.visualization.setAnimationSpeed(parseFloat(speed));
    }

    toggleBlochSpheres(show) {
        const blochContainer = document.querySelector('.bloch-sphere-container');
        blochContainer.style.display = show ? 'block' : 'none';
    }

    updateCircuitInfo() {
        this.circuitBuilder.updateCircuitInfo();
    }

    updateTimeline() {
        const timeline = document.getElementById('circuitTimeline');
        const slider = document.getElementById('timelineSlider');
        
        // Clear timeline
        timeline.innerHTML = '';
        
        // Add timeline steps
        const sortedCircuit = [...this.circuitBuilder.circuit].sort((a, b) => a.depth - b.depth);
        this.circuitSteps = sortedCircuit;
        
        sortedCircuit.forEach((gate, index) => {
            const step = document.createElement('div');
            step.className = 'timeline-step';
            step.textContent = gate.type;
            step.style.background = this.getGateColor(gate.type);
            
            if (index < this.currentStep) {
                step.classList.add('completed');
            } else if (index === this.currentStep) {
                step.classList.add('current');
            }
            
            timeline.appendChild(step);
        });
        
        // Update slider
        slider.max = sortedCircuit.length;
        slider.value = this.currentStep;
    }

    getGateColor(gateType) {
        const colors = {
            'X': '#ff6b6b',
            'Y': '#4ecdc4',
            'Z': '#45b7d1',
            'H': '#96ceb4',
            'S': '#feca57',
            'T': '#ff9ff3',
            'CNOT': '#ff6348',
            'CZ': '#2ed573',
            'SWAP': '#ffa502',
            'MEASURE': '#ffd93d'
        };
        return colors[gateType] || '#00d4ff';
    }

    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        overlay.classList.toggle('active', show);
    }

    showError(message) {
        // Simple error display - you could enhance this with a proper modal
        alert(message);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    loadSettings() {
        const settings = localStorage.getItem('quantumCircuitSettings');
        if (settings) {
            const parsed = JSON.parse(settings);
            
            if (parsed.apiToken) {
                document.getElementById('apiToken').value = parsed.apiToken;
                this.updateAPIToken(parsed.apiToken);
            }
            
            if (parsed.animationSpeed) {
                document.getElementById('animationSpeed').value = parsed.animationSpeed;
                this.updateAnimationSpeed(parsed.animationSpeed);
            }
            
            if (parsed.showBlochSpheres !== undefined) {
                document.getElementById('showBlochSpheres').checked = parsed.showBlochSpheres;
                this.toggleBlochSpheres(parsed.showBlochSpheres);
            }
        }
    }

    saveSettings() {
        const settings = {
            apiToken: document.getElementById('apiToken').value,
            animationSpeed: document.getElementById('animationSpeed').value,
            showBlochSpheres: document.getElementById('showBlochSpheres').checked
        };
        
        localStorage.setItem('quantumCircuitSettings', JSON.stringify(settings));
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quantumApp = new QuantumCircuitApp();
});

// Export for global access
window.QuantumCircuitApp = QuantumCircuitApp;