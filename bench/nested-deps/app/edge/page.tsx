import Client from '../client'

import { foo } from '../actions'

export default function Page() {
  return (
    <Client
      prop={foo}
      inline={async () => {
        'use server'
        console.log('inline')
      }}
    />
  )
}

export const runtime = 'edge'
