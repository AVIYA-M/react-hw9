import { useSelector } from 'react-redux'

function Button({ hebrewText, englishText, onClick }) {
  const { language, fontSize } = useSelector((state) => state.settings)

  return (
    <button onClick={onClick} style={{ fontSize: `${fontSize}px` }}>
      {language === 'he' ? hebrewText : englishText}
    </button>
  )
}

export default Button