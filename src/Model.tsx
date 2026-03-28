import { useGLTF } from '@react-three/drei'

export function Model(props: any) {
  const { scene } = useGLTF('/apple_vision_pro.glb')
  return <primitive object={scene} {...props} scale={1} position={[0, 0, 0]} />
}
