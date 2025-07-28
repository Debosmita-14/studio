'use client';
import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import * as THREE from 'three';

const CUBE_SIZE = 3;
const CUBIE_SIZE = 1;
const CUBIE_SPACING = 0.05;
const CUBE_CONTAINER_SIZE = CUBIE_SIZE + CUBIE_SPACING;

const COLORS = {
  right: '#F26419', // orange
  left: '#D94A0B', // red
  up: '#FFFFFF', // white
  down: '#FFD500', // yellow
  front: '#009E60', // green
  back: '#0051BA', // blue
  internal: '#1A1A1A', // dark grey for internal faces
};

const CUBE_FACES = {
  right: new THREE.MeshBasicMaterial({ color: COLORS.right }),
  left: new THREE.MeshBasicMaterial({ color: COLORS.left }),
  up: new THREE.MeshBasicMaterial({ color: COLORS.up }),
  down: new THREE.MeshBasicMaterial({ color: COLORS.down }),
  front: new THREE.MeshBasicMaterial({ color: COLORS.front }),
  back: new THREE.MeshBasicMaterial({ color: COLORS.back }),
  internal: new THREE.MeshBasicMaterial({ color: COLORS.internal, transparent: true, opacity: 0.5 }),
};

interface Cube3DProps {
  moves?: string[];
  onMovesComplete?: () => void;
}

const attach = (child: THREE.Object3D, scene: THREE.Scene, parent: THREE.Object3D) => {
    parent.updateWorldMatrix(true, false);
    const parentInverse = parent.matrixWorld.clone().invert();
    child.applyMatrix4(parentInverse);
    scene.remove(child);
    parent.add(child);
    child.updateWorldMatrix(true, false);
};

const detach = (child: THREE.Object3D, parent: THREE.Object3D, scene: THREE.Scene) => {
    parent.updateWorldMatrix(true, false);
    child.applyMatrix4(parent.matrixWorld);
    parent.remove(child);
    scene.add(child);
    child.updateWorldMatrix(true, false);
};


const Cube3D: React.FC<Cube3DProps> = ({ moves = [], onMovesComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cubeGroupRef = useRef<THREE.Group | null>(null);
  const animationQueue = useRef<(() => void)[]>([]);
  const isAnimating = useRef(false);

  const cubies = useMemo(() => {
    const cubieGeometry = new THREE.BoxGeometry(CUBIE_SIZE, CUBIE_SIZE, CUBIE_SIZE);
    const allCubies: THREE.Mesh[] = [];
    const offset = (CUBE_SIZE - 1) / 2;

    for (let x = 0; x < CUBE_SIZE; x++) {
      for (let y = 0; y < CUBE_SIZE; y++) {
        for (let z = 0; z < CUBE_SIZE; z++) {
          if (x > 0 && x < CUBE_SIZE - 1 && y > 0 && y < CUBE_SIZE - 1 && z > 0 && z < CUBE_SIZE - 1) {
            continue; // Skip inner invisible cubie
          }

          const materials = [
            x === CUBE_SIZE - 1 ? CUBE_FACES.right : CUBE_FACES.internal,
            x === 0 ? CUBE_FACES.left : CUBE_FACES.internal,
            y === CUBE_SIZE - 1 ? CUBE_FACES.up : CUBE_FACES.internal,
            y === 0 ? CUBE_FACES.down : CUBE_FACES.internal,
            z === CUBE_SIZE - 1 ? CUBE_FACES.front : CUBE_FACES.internal,
            z === 0 ? CUBE_FACES.back : CUBE_FACES.internal,
          ];

          const cubie = new THREE.Mesh(cubieGeometry, materials);
          cubie.position.set(
            (x - offset) * CUBE_CONTAINER_SIZE,
            (y - offset) * CUBE_CONTAINER_SIZE,
            (z - offset) * CUBE_CONTAINER_SIZE
          );
          allCubies.push(cubie);
        }
      }
    }
    return allCubies;
  }, []);

  const onAnimationComplete = useCallback(() => {
    isAnimating.current = false;
    if (animationQueue.current.length === 0) {
        onMovesComplete?.();
    } else {
        processAnimationQueue();
    }
  }, [onMovesComplete]);

  const processAnimationQueue = useCallback(() => {
    if (isAnimating.current || animationQueue.current.length === 0) {
      return;
    }
    isAnimating.current = true;
    const nextAnimation = animationQueue.current.shift();
    if (nextAnimation) {
      nextAnimation();
    } else {
        isAnimating.current = false;
    }
  }, []);

  const rotateFace = useCallback((axis: 'x' | 'y' | 'z', layer: number, direction: number) => {
    if (!sceneRef.current || !cubeGroupRef.current) {
        onAnimationComplete();
        return;
    };
    
    const pivot = new THREE.Object3D();
    sceneRef.current.add(pivot);

    const cubiesToRotate: THREE.Mesh[] = [];
    const layerPosition = (layer - (CUBE_SIZE-1)/2) * CUBE_CONTAINER_SIZE;

    cubeGroupRef.current.children.forEach(child => {
      const cubie = child as THREE.Mesh;
      const pos = cubie.position[axis];
      if (Math.abs(pos - layerPosition) < 0.1) {
        cubiesToRotate.push(cubie);
      }
    });

    cubiesToRotate.forEach(cubie => {
       attach(cubie, sceneRef.current!, pivot);
    });

    const start = { angle: 0 };
    const end = { angle: (Math.PI / 2) * direction };

    // Simple animation loop, for a real app, you'd use a library like GSAP or tween.js
    const duration = 300; // ms
    let startTime: number | null = null;
    
    const animate = (time: number) => {
      if (startTime === null) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      
      pivot.rotation[axis] = start.angle + (end.angle - start.angle) * progress;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        pivot.rotation[axis] = end.angle;
        pivot.updateMatrixWorld();
        
        cubiesToRotate.forEach(cubie => {
          detach(cubie, pivot, sceneRef.current!);
        });
        sceneRef.current?.remove(pivot);
        onAnimationComplete();
      }
    };
    requestAnimationFrame(animate);
  }, [onAnimationComplete]);
  
  const executeMove = useCallback((move: string) => {
    const prime = move.includes("'");
    const double = move.includes("2");
    const moveChar = move.charAt(0).toUpperCase();
    const direction = prime ? -1 : 1;
    
    const moveMap: { [key: string]: () => void } = {
        'R': () => rotateFace('x', 2, direction),
        'L': () => rotateFace('x', 0, -direction),
        'U': () => rotateFace('y', 2, direction),
        'D': () => rotateFace('y', 0, -direction),
        'F': () => rotateFace('z', 2, direction),
        'B': () => rotateFace('z', 0, -direction),
        'M': () => rotateFace('x', 1, -direction),
    };

    if (moveMap[moveChar]) {
        if(double) {
            animationQueue.current.unshift(moveMap[moveChar]);
            animationQueue.current.unshift(moveMap[moveChar]);
        } else {
            animationQueue.current.unshift(moveMap[moveChar]);
        }
    }
  }, [rotateFace]);

  useEffect(() => {
    if(moves.length > 0 && !isAnimating.current) {
      animationQueue.current = [];
      for (const moveStr of moves) {
        const prime = moveStr.includes("'");
        const double = moveStr.includes("2");
        const moveChar = moveStr.charAt(0).toUpperCase();
        let direction = prime ? -1 : 1;
        
        const rotationFunc = (axis: 'x' | 'y' | 'z', layer: number, dir: number) => () => rotateFace(axis, layer, dir);

        const moveActions: { [key: string]: () => void } = {
            'R': rotationFunc('x', 2, direction),
            'L': rotationFunc('x', 0, -direction),
            'U': rotationFunc('y', 2, direction),
            'D': rotationFunc('y', 0, -direction),
            'F': rotationFunc('z', 2, direction),
            'B': rotationFunc('z', 0, -direction),
            'M': rotationFunc('x', 1, -direction),
        };

        if (moveActions[moveChar]) {
            if(double) {
                animationQueue.current.push(moveActions[moveChar]);
                animationQueue.current.push(moveActions[moveChar]);
            } else {
                animationQueue.current.push(moveActions[moveChar]);
            }
        }
      }
      processAnimationQueue();
    }
  }, [moves, processAnimationQueue, rotateFace]);


  useEffect(() => {
    if (!mountRef.current || rendererRef.current) return;

    const currentMount = mountRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null; 
    cameraRef.current = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const cubeGroup = new THREE.Group();
    cubies.forEach(cubie => cubeGroup.add(cubie));
    scene.add(cubeGroup);
    cubeGroupRef.current = cubeGroup;

    cameraRef.current.position.set(6, 7, 8);
    cameraRef.current.lookAt(cubeGroup.position);

    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => { isDragging = true; previousMousePosition = { x: e.clientX, y: e.clientY }; };
    const onMouseUp = () => { isDragging = false; };
    const onMouseMove = (e: MouseEvent) => {
        if (!isDragging || !cubeGroupRef.current) return;
        
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        cubeGroupRef.current.rotation.y += deltaX * 0.005;
        cubeGroupRef.current.rotation.x += deltaY * 0.005;

        previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    currentMount.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    const animate = function () {
      requestAnimationFrame(animate);
      renderer.render(scene, cameraRef.current!);
    };
    animate();
    
    const handleResize = () => {
        if(mountRef.current && cameraRef.current) {
            const width = mountRef.current.clientWidth;
            const height = mountRef.current.clientHeight;
            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            renderer.setSize(width, height);
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      
      if (currentMount && rendererRef.current) {
        currentMount.removeChild(rendererRef.current.domElement);
      }
      renderer.dispose();
      rendererRef.current = null;
    };
  }, [cubies]);

  return <div ref={mountRef} className="w-full h-64 md:h-80 rounded-lg cursor-grab active:cursor-grabbing" />;
};

export default Cube3D;
