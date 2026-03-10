import Client from './client'

import { foo } from './actions'

export default function Page() {
  return <Client prop={foo} inline={foo} />
}
