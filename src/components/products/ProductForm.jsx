/*import AIDetailsList from "./AIDetailsList"

export default function ProductForm() {
  return (
    <div>
      <input placeholder="Product Name" />
      <br /><br />
      <textarea placeholder="Product Description" />
      <br /><br />

      <button>Generate AI Details</button>

      <AIDetailsList />
    </div>
  )
}*/

import { useState } from "react"
import { generateAIDetails, createProduct, updateProduct } from "../../services/api"
import AIDetailsList from "./AIDetailsList"

export default function ProductForm() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [aiDetails, setAiDetails] = useState([])
  const [approved, setApproved] = useState([])
  const [productId, setProductId] = useState(null)

  const handleGenerate = async () => {
    const res = await generateAIDetails({ description })
    setAiDetails(res.data)
  }

  const handleCreate = async () => {
    const res = await createProduct({
      name,
      description,
      aiGeneratedDetails: aiDetails,
      approvedDetails: []
    })

    setProductId(res.data._id)
    alert("Product created")
  }

  const handleSaveApproved = async () => {
    await updateProduct(productId, { approvedDetails: approved })
    alert("Approved details saved")
  }

  return (
    <div>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          placeholder="Enter product name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Product Description</label>
        <textarea
          placeholder="Describe your product"
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows="4"
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <button className="btn" onClick={handleGenerate} style={{ marginRight: '1rem' }}>
          Generate AI Details
        </button>
        <button className="btn btn-secondary" onClick={handleCreate}>
          Create Product
        </button>
      </div>

      <AIDetailsList
        aiDetails={aiDetails}
        approved={approved}
        setApproved={setApproved}
      />

      {productId && (
        <button className="btn" onClick={handleSaveApproved} style={{ marginTop: '1rem' }}>
          Save Approved Items
        </button>
      )}
    </div>
  )
}

