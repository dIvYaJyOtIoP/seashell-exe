import { useCallback, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

const KEY = 'seashell:intro-seen'

function hasSeen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function useIntro() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  // Decided once per load: only the front door (/) opens with the intro.
  const [show, setShow] = useState(() => pathname === '/' && !hasSeen())

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // Storage blocked: React state still prevents a replay until reload.
    }
    setShow(false)
    void navigate('/', { replace: true })
  }, [navigate])

  return { show, finish }
}
