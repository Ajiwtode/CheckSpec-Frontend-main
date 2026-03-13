import type { TypedUseSelectorHook } from 'react-redux'
import { useSelector } from 'react-redux'

import type { RootState } from '../store'

// typed version of useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
