// Scroll to an element by id with retries (useful after navigation)
export default function scrollToId(id){
  const targetId = id || 'home'
  const tryScroll = (attempt=0) => {
    const el = document.getElementById(targetId)
    if (el){
      el.scrollIntoView({ behavior: 'smooth' })
      return true
    }
    if (attempt > 10) return false
    setTimeout(()=>tryScroll(attempt+1), 120)
    return false
  }
  return tryScroll()
}

