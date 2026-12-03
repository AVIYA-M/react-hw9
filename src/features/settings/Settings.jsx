import { useSelector, useDispatch } from 'react-redux'
import { toggleLanguage, changeFontSize, resetSettings } from './settingsSlice'

function Settings() {
  const { language, fontSize } = useSelector((state) => state.settings)
  const dispatch = useDispatch()

  return (
    <section>
      <h2>הגדרות</h2>

      <p>שפה נוכחית: {language === 'he' ? 'עברית' : 'English'}</p>
      <button onClick={() => dispatch(toggleLanguage())}>החלפת שפה</button>

      <p>גודל כתב נוכחי: {fontSize}px</p>
      <input
        type="range"
        min="10"
        max="30"
        value={fontSize}
        onChange={(event) => dispatch(changeFontSize(Number(event.target.value)))}
      />

      <button onClick={() => dispatch(resetSettings())}>איפוס הגדרות</button>
    </section>
  )
}

export default Settings