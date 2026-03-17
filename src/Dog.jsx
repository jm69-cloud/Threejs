import React from 'react'
import { Canvas,useThree } from '@react-three/fiber'

useThree(({cameraFar,Scene,gl}) => () {})

const Dog = () => {
  return (
 
      <mesh>
        <meshBasicMaterial color={0x00ff00}/>
        <boxGeometry args={[1,1,1]}/>
      </mesh>

  )
}

export default Dog
