'use client'

import { foo } from './actions'

export default function Client({ prop, inline }) {
  return (
    <div>
      <button onClick={foo}>imported</button>
      <button onClick={prop}>prop</button>
      <button onClick={inline}>inline</button>
    </div>
  )
}
