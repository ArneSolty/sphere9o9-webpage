/**
 * The stylised site name. Screen readers get the plain spelling, because
 * they would read "Ξ" as the Greek letter Xi.
 */
function SiteName() {
  return (
    <>
      <span className="site-name" aria-hidden="true">
        SPHΞRE 9O9
      </span>
      <span className="sr-only">Sphere 9O9</span>
    </>
  )
}

export default SiteName
