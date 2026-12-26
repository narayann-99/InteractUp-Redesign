import { Component, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function latLonToVec3(lat, lon, radius) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Key InteractUp hub coordinates centered visually on India + international summits
const HUB_NODES = [
  { name: 'New Delhi', lat: 28.61, lon: 77.2, primary: true },
  { name: 'Mumbai', lat: 19.07, lon: 72.87 },
  { name: 'Bengaluru', lat: 12.97, lon: 77.59 },
  { name: 'Pune', lat: 18.52, lon: 73.85 },
  { name: 'Kolkata', lat: 22.57, lon: 88.36 },
  { name: 'Hyderabad', lat: 17.38, lon: 78.48 },
  { name: 'Chennai', lat: 13.08, lon: 80.27 },
  { name: 'Jaipur', lat: 26.91, lon: 75.78 },
  { name: 'Singapore', lat: 1.35, lon: 103.82, global: true },
  { name: 'Dubai', lat: 25.2, lon: 55.27, global: true },
  { name: 'London', lat: 51.5, lon: -0.12, global: true },
  { name: 'Tokyo', lat: 35.67, lon: 139.65, global: true },
  { name: 'Nairobi', lat: -1.29, lon: 36.82, global: true },
];

const ARC_PAIRS = [
  [0, 1], [0, 2], [0, 4], [0, 7], [1, 3], [1, 5], [2, 6], [2, 5],
  [0, 9], [0, 8], [0, 10], [8, 11], [9, 12], [2, 8],
];

function NetworkGlobe({ isDark, reducedMotion }) {
  const groupRef = useRef();
  const ringRefA = useRef();
  const ringRefB = useRef();
  const pulseRefs = useRef([]);

  const radius = 1.82;

  // Fibonacci sphere dot cloud for crisp global presence
  const dotGeometry = useMemo(() => {
    const count = 1100;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const nodeVectors = useMemo(
    () => HUB_NODES.map((n) => latLonToVec3(n.lat, n.lon, radius + 0.03)),
    []
  );

  // Curved great-circle arcs connecting Delhi & global hubs
  const arcCurves = useMemo(() => {
    return ARC_PAIRS.map(([aIdx, bIdx]) => {
      const start = nodeVectors[aIdx];
      const end = nodeVectors[bIdx];
      const dist = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(radius + 0.24 + dist * 0.22);
      return new THREE.QuadraticBezierCurve3(start, mid, end);
    });
  }, [nodeVectors]);

  const arcGeometries = useMemo(() => {
    return arcCurves.map((curve, idx) => {
      return new THREE.TubeGeometry(curve, 36, idx >= 8 ? 0.008 : 0.011, 6, false);
    });
  }, [arcCurves]);

  // Initial rotation calibrated so the India hub cluster faces front-center on load
  const baseRotationY = useMemo(() => -2.28, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;

    if (!reducedMotion) {
      groupRef.current.rotation.y += dt * 0.085;
      const targetX = 0.28 + state.pointer.y * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      if (ringRefA.current) ringRefA.current.rotation.z += dt * 0.06;
      if (ringRefB.current) ringRefB.current.rotation.x -= dt * 0.04;

      const t = state.clock.elapsedTime;
      pulseRefs.current.forEach((mesh, i) => {
        if (!mesh) return;
        const curve = arcCurves[i % arcCurves.length];
        const progress = (t * (0.2 + (i % 3) * 0.05) + i * 0.17) % 1;
        mesh.position.copy(curve.getPoint(progress));
      });
    }
  });

  const coreColor = isDark ? '#0B1730' : '#DCE7F9';
  const dotColor = isDark ? '#6091FF' : '#2563EB';
  const wireColor = isDark ? '#2F6BFF' : '#1D4ED8';
  const nodePrimary = isDark ? '#FFFFFF' : '#1D4ED8';
  const ringColor = isDark ? '#3B82F6' : '#2563EB';

  return (
    <group>
      <group ref={groupRef} rotation={[0.28, baseRotationY, 0.08]}>
        {/* Inner solid architectural sphere */}
        <mesh>
          <sphereGeometry args={[radius - 0.04, 48, 48]} />
          <meshStandardMaterial
            color={coreColor}
            roughness={0.82}
            metalness={0.18}
            transparent
            opacity={isDark ? 0.92 : 0.72}
          />
        </mesh>

        {/* Subtle geometric icosahedron latitude wireframe */}
        <mesh>
          <sphereGeometry args={[radius - 0.01, 24, 18]} />
          <meshBasicMaterial
            color={wireColor}
            wireframe
            transparent
            opacity={isDark ? 0.11 : 0.12}
          />
        </mesh>

        {/* Dotted global distribution shell */}
        <points geometry={dotGeometry}>
          <pointsMaterial
            color={dotColor}
            size={isDark ? 0.026 : 0.024}
            transparent
            opacity={isDark ? 0.65 : 0.45}
            sizeAttenuation
          />
        </points>

        {/* Connecting dimensional orbital arc tubes */}
        {arcGeometries.map((geo, idx) => (
          <mesh key={idx} geometry={geo}>
            <meshBasicMaterial
              color={idx >= 8 ? (isDark ? '#93C5FD' : '#1E40AF') : wireColor}
              transparent
              opacity={isDark ? (idx >= 8 ? 0.58 : 0.88) : 0.68}
            />
          </mesh>
        ))}

        {/* Moving signal packets along arcs */}
        {!reducedMotion &&
          arcCurves.slice(0, 7).map((_, idx) => (
            <mesh
              key={`pulse-${idx}`}
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial color={isDark ? '#E0EAFF' : '#1D4ED8'} />
            </mesh>
          ))}

        {/* City & global summit node markers */}
        {HUB_NODES.map((node, idx) => (
          <group key={node.name} position={nodeVectors[idx]}>
            <mesh>
              <sphereGeometry args={[node.primary ? 0.075 : node.global ? 0.048 : 0.056, 16, 16]} />
              <meshBasicMaterial
                color={node.primary ? (isDark ? '#FFFFFF' : '#1D4ED8') : node.global ? '#93C5FD' : nodePrimary}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[node.primary ? 0.11 : 0.075, node.primary ? 0.138 : 0.095, 28]} />
              <meshBasicMaterial
                color={wireColor}
                side={THREE.DoubleSide}
                transparent
                opacity={node.primary ? 0.9 : 0.55}
              />
            </mesh>
          </group>
        ))}
      </group>

          {/* Outer architectural orbital rings */}
      <mesh ref={ringRefA} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[2.32, 0.006, 8, 120]} />
        <meshBasicMaterial color={ringColor} transparent opacity={isDark ? 0.34 : 0.24} />
      </mesh>
      <mesh ref={ringRefB} rotation={[Math.PI / 3.1, -0.45, 0.2]}>
        <torusGeometry args={[2.56, 0.004, 8, 120]} />
        <meshBasicMaterial color={ringColor} transparent opacity={isDark ? 0.18 : 0.14} />
      </mesh>
    </group>
  );
}

function StaticFallback({ isDark }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center rounded-[calc(1.75rem-0.45rem)]"
      style={{
        background: isDark
          ? 'radial-gradient(circle at 50% 45%, rgba(47,107,255,0.28), rgba(13,21,37,0.95) 68%)'
          : 'radial-gradient(circle at 50% 45%, rgba(29,78,216,0.18), rgba(237,241,248,0.95) 68%)',
      }}
    >
      <div className="text-center px-6">
        <p className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          45+ Campus Nodes
        </p>
        <p className="text-sm text-[var(--text-secondary)] mt-2">
          Pan-India and international youth exchange network
        </p>
      </div>
    </div>
  );
}

export function Scene3D({ isDark, reducedMotion }) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <StaticFallback isDark={isDark} />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticFallback isDark={isDark} />}>
      <div className="w-full h-full relative" aria-label="Interactive 3D network globe connecting Indian campus chapters and global summits">
        <Canvas
          camera={{ position: [0, 0.15, 6.45], fov: 44 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            const handleLost = (e) => {
              e.preventDefault();
              setContextLost(true);
            };
            gl.domElement.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <ambientLight intensity={isDark ? 0.55 : 0.9} />
          <directionalLight position={[6, 5, 6]} intensity={isDark ? 1.5 : 1.1} color={isDark ? '#b8d1ff' : '#ffffff'} />
          <directionalLight position={[-5, -3, -4]} intensity={isDark ? 0.55 : 0.35} color="#2f6bff" />
          <NetworkGlobe isDark={isDark} reducedMotion={reducedMotion} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            dampingFactor={0.05}
            rotateSpeed={0.55}
            minPolarAngle={Math.PI * 0.25}
            maxPolarAngle={Math.PI * 0.78}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
