import './index.css'

const FiltersGroup = props => {
  const {
    categoryOptions,
    ratingsList,
    searchInput,
    activeCategoryId,
    activeRatingId,
    onChangeCategory,
    onChangeRating,
    onChangeSearchInput,
    onInitiateSearch,
    clearFilters,
  } = props

  const onChangeInput = event => {
    onChangeSearchInput(event.target.value)
  }

  const onEnterClick = event => {
    if (event.key === 'Enter') {
      onInitiateSearch()
    }
  }

  const onClearBtnClick = () => {
    clearFilters()
  }

  return (
    <div className="filters-group-container">
      <>
        <input
          type="search"
          className="search-ip"
          placeholder="Search"
          onChange={onChangeInput}
          value={searchInput}
          onKeyDown={onEnterClick}
        />
      </>
      <>
        <h1 className="sub-heading">Category</h1>
        <ul className="category-ul">
          {categoryOptions.map(eachItem => (
            <li className="category-item" key={eachItem.categoryId}>
              <button
                type="button"
                className="category-btn"
                onClick={() => onChangeCategory(eachItem.categoryId)}
              >
                <p
                  className={`normal-btn ${
                    activeCategoryId === eachItem.categoryId ? 'active-btn' : ''
                  }`}
                >
                  {eachItem.name}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </>
      <>
        <h1 className="sub-heading">Rating</h1>
        <ul className="rating-ul">
          {ratingsList.map(eachItem => (
            <li className="rating-item" key={eachItem.ratingId}>
              <button
                type="button"
                className="img-btn"
                onClick={() => onChangeRating(eachItem.ratingId)}
              >
                <img
                  src={eachItem.imageUrl}
                  alt={`rating ${eachItem.ratingId}`}
                  className="star-img"
                />
                <p
                  className={`normal-p ${
                    activeRatingId === eachItem.ratingId ? 'active-p' : ''
                  }`}
                >
                  & up
                </p>
              </button>
            </li>
          ))}
        </ul>
      </>
      <button type="button" className="clear-btn" onClick={onClearBtnClick}>
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
