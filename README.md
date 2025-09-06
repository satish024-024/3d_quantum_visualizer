# 3D Quantum Circuit Visualizer

An advanced 3D quantum circuit visualization web application with real-time IBM Qiskit integration and execution capabilities.

![Quantum Visualizer](https://img.shields.io/badge/Quantum-Visualizer-blue)
![Three.js](https://img.shields.io/badge/Three.js-3D-green)
![IBM Quantum](https://img.shields.io/badge/IBM-Quantum-red)
![Qiskit](https://img.shields.io/badge/Qiskit-Integrated-orange)

## 🌟 Features

### 3D Visualization Engine
- **Three.js-based 3D rendering** with WebGL optimization
- **Interactive 3D qubits** as glowing spheres with quantum state visualization
- **Animated quantum gates** with realistic 3D models and special effects
- **Real-time Bloch sphere** representations for qubit states
- **Smooth camera controls** (orbit, zoom, pan) with mouse/touch support
- **Circuit depth visualization** in Z-axis with time progression
- **Quantum state evolution** animation during circuit execution

### Quantum Gates Library
- **Single-qubit gates**: X, Y, Z, H (Hadamard), S, T, RX, RY, RZ
- **Two-qubit gates**: CNOT, CZ, SWAP, CRX, CRY, CRZ
- **Three-qubit gates**: Toffoli (CCX), Fredkin (CSWAP)
- **Custom parametric gates** with adjustable angles
- **Measurement operations** with classical bit outputs
- **Barrier and reset operations** for circuit control
- **Drag-and-drop gate placement** system with visual feedback

### Circuit Builder Interface
- **Intuitive drag-and-drop** from comprehensive gate palette
- **Dynamic qubit/classical bit** addition and removal
- **Real-time circuit validation** with error highlighting
- **Undo/redo functionality** with operation history
- **Circuit optimization suggestions** using Qiskit transpiler
- **Copy/paste circuit segments** for efficient circuit design
- **Circuit templates** and quantum algorithm examples

### IBM Qiskit Integration
- **Real IBM Quantum API** connectivity with secure authentication
- **IBM Quantum Network** backend selection (simulators + real devices)
- **Queue status and device availability** monitoring
- **Job submission and monitoring** with real-time status updates
- **Real-time execution results** with probability distributions
- **Quantum job history** and management dashboard
- **Error mitigation options** and calibration data display

### Advanced Quantum Features
- **Quantum state vector display** with amplitude and phase information
- **Probability distribution visualization** in 3D histograms
- **Quantum entanglement indicators** with connection visualization
- **Decoherence and noise modeling** for realistic simulation
- **Quantum teleportation demonstrations** with step-by-step animation
- **Bell state preparations** and measurements
- **Quantum Fourier Transform** visualization with phase animations

### Results & Analysis
- **3D histogram** of measurement outcomes with interactive exploration
- **Statistical analysis** of quantum results with confidence intervals
- **Fidelity measurements** comparing simulated vs real device results
- **Quantum process tomography** visualization in 3D parameter space
- **Real vs simulated results comparison** with detailed metrics
- **Export results** to CSV, JSON, and image formats

### Educational Components
- **Interactive quantum mechanics tutorials** with 3D demonstrations
- **Step-by-step circuit explanations** with gate-by-gate breakdown
- **Quantum algorithm library** (Deutsch, Grover, Shor, etc.)
- **Interactive quantum games** and challenges for learning
- **Guided circuit building exercises** with hints and solutions

## 🚀 Quick Start

### Prerequisites
- Modern web browser with WebGL support
- IBM Quantum account (optional, for real device execution)
- Local web server (recommended for full functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-repo/3d-quantum-circuit-visualizer.git
   cd 3d-quantum-circuit-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### IBM Quantum Setup (Optional)

1. **Create IBM Quantum account** at [quantum-computing.ibm.com](https://quantum-computing.ibm.com)
2. **Generate API token** in your IBM Quantum account
3. **Connect in the application** using the IBM Connect button
4. **Select backend** (simulator or real device)
5. **Submit circuits** for execution

## 🏗️ Architecture

### Core Components

```
├── main.js              # Application entry point and coordination
├── QuantumVisualizer.js # Three.js 3D rendering and visualization
├── QuantumCircuit.js    # Quantum circuit logic and Qiskit integration
├── Gate3D.js           # 3D gate models and animations
├── IBMIntegration.js   # IBM Quantum API connectivity
├── styles.css          # Quantum-inspired UI with glassmorphism
└── index.html          # Main application interface
```

### Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics**: Three.js with custom shaders and WebGL
- **Quantum Library**: Qiskit.js for quantum computations
- **IBM Integration**: IBM Quantum API with RESTful communication
- **Styling**: Modern CSS with glassmorphism and quantum aesthetics
- **Performance**: Web Workers for heavy quantum computations

## 🎮 Usage

### Basic Circuit Creation

1. **Add Qubits**: Use the "+" button to add quantum bits
2. **Drag Gates**: Drag quantum gates from the palette to circuit positions
3. **Connect Gates**: Gates automatically connect in sequence
4. **Visualize**: Watch the 3D circuit build in real-time
5. **Execute**: Run the circuit on simulator or real IBM device

### Advanced Features

- **Camera Controls**: Right-click and drag to orbit, scroll to zoom
- **Gate Properties**: Click gates to view/modify parameters
- **State Visualization**: Monitor quantum state evolution
- **Export Circuits**: Save circuits as QASM or JSON
- **Batch Execution**: Submit multiple circuits simultaneously

## 🔧 Configuration

### Performance Settings

```javascript
// In QuantumVisualizer.js
const PERFORMANCE_CONFIG = {
    maxQubits: 20,
    animationFrameRate: 60,
    shadowQuality: 'high',
    particleEffects: true
};
```

### IBM Quantum Settings

```javascript
// In IBMIntegration.js
const IBM_CONFIG = {
    apiTimeout: 30000,
    maxRetries: 3,
    defaultShots: 1024,
    optimizationLevel: 1
};
```

## 📚 API Reference

### QuantumVisualizer Class

```javascript
const visualizer = new QuantumVisualizer('canvas-id');

// Core methods
visualizer.updateCircuit(circuit);
visualizer.playAnimation();
visualizer.resetCamera();
visualizer.toggleGrid();
```

### QuantumCircuit Class

```javascript
const circuit = new QuantumCircuit();

// Circuit operations
circuit.createCircuit(numQubits);
circuit.addGate('H', 0);
circuit.measure(0, 1024);
```

### IBM Integration

```javascript
const ibm = new IBMIntegration();

// Authentication
await ibm.connect('your-ibm-token');

// Job operations
const job = await ibm.submitJob(circuit, 1024);
const results = await ibm.getJobResults(job.id);
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`
5. Make changes and test thoroughly
6. Submit pull request

### Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run linter
npm run lint
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **IBM Quantum** for providing the quantum computing platform
- **Qiskit** development team for the quantum software framework
- **Three.js** community for the 3D graphics library
- **Open source contributors** who make quantum computing accessible

## 📞 Support

- **Documentation**: [docs.quantum-visualizer.com](https://docs.quantum-visualizer.com)
- **Issues**: [GitHub Issues](https://github.com/your-repo/3d-quantum-circuit-visualizer/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/3d-quantum-circuit-visualizer/discussions)
- **Email**: support@quantum-visualizer.com

## 🔮 Future Roadmap

- [ ] **AR/VR Support** for immersive quantum visualization
- [ ] **Collaborative Editing** with real-time synchronization
- [ ] **Mobile Applications** for iOS and Android
- [ ] **Cloud Integration** with additional quantum providers
- [ ] **Advanced Algorithms** library with tutorials
- [ ] **Quantum Error Correction** visualization
- [ ] **Performance Optimization** for large circuits (50+ qubits)

---

**Built with ❤️ for the quantum computing community**

*Experience the future of quantum circuit design in stunning 3D!*
