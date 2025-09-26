export default function Index({
  children,
  search,
}: {
  children?: React.ReactNode
  search?: React.ReactNode
}) {
  return (
    <>
      {children}
      {search}
    </>
  )
}
