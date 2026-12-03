import { useSelector } from 'react-redux'

function List({ hebrewItems, englishItems }) {
  const { language, fontSize } = useSelector((state) => state.settings)
  const items = language === 'he' ? hebrewItems : englishItems

  return (
    <ul style={{ fontSize: `${fontSize}px` }}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default List