function Settings() {
  return (
    <section>
      <h2>הגדרות</h2>

      <button>החלפת שפה</button>

      <label>
        גודל כתב
        <input type="range" min="10" max="30" defaultValue="16" />
      </label>
    </section>
  )
}

export default Settings