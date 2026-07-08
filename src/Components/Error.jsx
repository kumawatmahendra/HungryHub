import { useRouteError } from "react-router-dom"
function Error() {
  const error = useRouteError()
  console.log(error);
  return (
    <div>
      <h1>Oops!!!</h1>
      <h2>Something Went Wrong!!  </h2>
      <h3>{error.status}</h3>
    </div>
  )
}

export default Error