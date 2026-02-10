export default function Toolbar({ editorRef }) {

  const format = (command, value = null) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      editorRef.current.focus()
    }
  }

  return (
    <div className="editor-toolbar">
      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => format("bold")}
          title="Bold"
        >
          <strong>B</strong>
        </button>
      </div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => format("formatBlock", "h1")}
          title="Heading 1"
        >
          H1
        </button>
        <button
          className="toolbar-btn"
          onClick={() => format("formatBlock", "h2")}
          title="Heading 2"
        >
          H2
        </button>
        <button
          className="toolbar-btn"
          onClick={() => format("formatBlock", "h3")}
          title="Heading 3"
        >
          H3
        </button>
        <button
          className="toolbar-btn"
          onClick={() => format("formatBlock", "h4")}
          title="Heading 4"
        >
          H4
        </button>
      </div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => format("insertUnorderedList")}
          title="Bullet List"
        >
          •
        </button>
        <button
          className="toolbar-btn"
          onClick={() => format("insertOrderedList")}
          title="Numbered List"
        >
          1.
        </button>
      </div>
    </div>
  )
}
