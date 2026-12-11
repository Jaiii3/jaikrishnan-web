export default function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-editorial px-4 sm:px-8 lg:px-14 ${className}`}>{children}</div>
}
