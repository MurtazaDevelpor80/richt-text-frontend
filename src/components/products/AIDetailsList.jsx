/*export default function AIDetailsList() {
  const dummyData = [
    "High quality material",
    "Long lasting battery",
    "Eco friendly design"
  ]

  return (
    <ul>
      {dummyData.map((item, i) => (
        <li key={i}>
          {item} <button>Remove</button>
        </li>
      ))}
    </ul>
  )
}*/

export default function AIDetailsList({ aiDetails, approved, setApproved }) {

  const toggleItem = (item) => {
    if (approved.includes(item)) {
      setApproved(approved.filter(i => i !== item))
    } else {
      setApproved([...approved, item])
    }
  }

  return (
    <div>
      <h4>AI Generated Details</h4>

      {aiDetails.map((item, i) => (
        <div key={i}>
          <input
            type="checkbox"
            checked={approved.includes(item)}
            onChange={() => toggleItem(item)}
          />
          {item}
        </div>
      ))}
    </div>
  )
}

