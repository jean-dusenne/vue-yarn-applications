import { createAppRouter } from 'shared'
import { routes } from '../routes'

export default createAppRouter([{ path: '/', children: routes }])
