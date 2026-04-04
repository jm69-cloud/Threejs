import React, { useEffect } from 'react'
import * as THREE from "three"
import { useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'
import { texture } from 'three/tsl'

const Dog = () => {

  const model = useGLTF("/dog.drc.glb")

  const textures = useTexture({
    normalMap: "/dog_normals.jpg",
    sampleMatCap: "/matcap/mat-2.png",

  }, (texture) => {
    textures.normalMap.flipY = false
    textures.sampleMatCap.colorSpace = THREE.SRGBColorSpace

  })

  const branches = useTexture({
    branchnormalmap: "/branches_normals.jpg",
    branchmap: "/branches_diffuse.jpg"
  },(texture2)=>{
    textures.sampleMatCap.colorSpace = THREE.SRGBColorSpace
  })


  //  // second method (texture) => {
  //     textures.normalMap.flipY = false
  //     textures.sampleMatCap.colorSpace = THREE.SRGBColorSpace
  //   }


  //   const [normalMap, sampleMatCap] = useTexture(["/dog_normals.jpg","/matcap/mat-2.png"]).map((texture) => {
  //     texture.flipY = false
  //     texture.colorSpace = THREE.SRGBColorSpace
  //     return texture
  //   })
  // }


  useThree(({ camera, scene, gl }) => {
    camera.position.z = 0.6
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  })

  const dogmaterial = new THREE.MeshMatcapMaterial({
    normalMap: textures.normalMap,
    matcap: textures.sampleMatCap
  })

  const branchematerial = new THREE.MeshMatcapMaterial({
    normalMap: branches.branchnormalmap,
    map: branches.branchmap
  })


  const { actions } = useAnimations(model.animations, model.scene)
  useEffect(() => {
    actions["Take 001"].play()
  }, [actions])

  model.scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      child.material = dogmaterial
    } else {
      child.material = branchematerial
    }
  })

  return (
    <>
      <primitive object={model.scene} position={[0.25, -0.58, 0]} rotation={[0, Math.PI / 3, 0]} />
      <directionalLight position={[0, 5, 5]} color={"#FFFFFF"} intensity={1} />
    </>
  )
}

export default Dog