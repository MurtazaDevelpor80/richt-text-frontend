import { useRef } from "react"
import Toolbar from "./Toolbar"
import "./editor.css"
import { savePolicy } from "../../services/api"

export default function RichTextEditor() {
  const editorRef = useRef()

  const handleSave = async () => {
    const contentHTML = editorRef.current.innerHTML

    await savePolicy({
      title: "Policy Page",
      contentHTML
    })

    alert("Policy saved")
  }

  return (
    <div className="editor-container">
      <Toolbar editorRef={editorRef} />

      <div
        ref={editorRef}
        contentEditable
        className="editor-box"
        data-placeholder="Write policy here..."
      ></div>

      <div className="editor-actions">
        <button className="btn btn-primary" onClick={handleSave}>
          Save Policy
        </button>
      </div>
    </div>
  )
}

