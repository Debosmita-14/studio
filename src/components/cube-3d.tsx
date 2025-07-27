'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const Cube3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!mountRef.current || rendererRef.current) return;

    const currentMount = mountRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null; 
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;


    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(2, 5, 5);
    scene.add(directionalLight);

    // Cube materials
    const materials = [
      new THREE.MeshStandardMaterial({ color: 0xff5800, roughness: 0.2, metalness: 0.1 }), // Right face (Orange)
      new THREE.MeshStandardMaterial({ color: 0xc41e3a, roughness: 0.2, metalness: 0.1 }), // Left face (Red)
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.1 }), // Top face (White)
      new THREE.MeshStandardMaterial({ color: 0xffd500, roughness: 0.2, metalness: 0.1 }), // Bottom face (Yellow)
      new THREE.MeshStandardMaterial({ color: 0x009e60, roughness: 0.2, metalness: 0.1 }), // Front face (Green)
      new THREE.MeshStandardMaterial({ color: 0x0051ba, roughness: 0.2, metalness: 0.1 }), // Back face (Blue)
    ];

    const cubeGroup = new THREE.Group();
    
    const geometry = new THREE.BoxGeometry(3, 3, 3);
    const cube = new THREE.Mesh(geometry, materials);
    cubeGroup.add(cube);
    
    scene.add(cubeGroup);

    camera.position.z = 6;
    
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
        isDragging = false;
    };
    
    const onMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        cubeGroup.rotation.y += deltaX * 0.005;
        cubeGroup.rotation.x += deltaY * 0.005;

        previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    currentMount.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    const animate = function () {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();
    
    const handleResize = () => {
        if(mountRef.current) {
            const width = mountRef.current.clientWidth;
            const height = mountRef.current.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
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
  }, []);

  return <div ref={mountRef} className="w-full h-64 md:h-80 rounded-lg cursor-grab active:cursor-grabbing" />;
};

export default Cube3D;
