import { Lead } from "../hooks/useAxiosData"

const LeadsCard = ({name, notes, status }:Lead) => {
  return (
    <div>
        <p>{name}</p>
        <p>{status}</p>
        <p>{notes}</p>
    </div>
  )
}

export default LeadsCard