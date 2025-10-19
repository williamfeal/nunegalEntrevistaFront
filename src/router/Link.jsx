import { useRouter } from './useRouter.js'

export default function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter()

  const handleClick = (event) => {
    if (onClick) {
      onClick(event)
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return
    }

    event.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
