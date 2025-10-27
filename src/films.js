const movies = require('./data')

// Exercise 1: Get the array of all directors.
function getAllDirectors(array) {
  let result =  array.map(obj => obj.director);
  console.log("EXERCICE 1 ->", result);
  return result;
}

// Exercise 2: Get the films of a certain director
function getMoviesFromDirector(array, director) {
  let result = array.filter(obj => obj.director === director);
  return result; 
}

// Exercise 3: Calculate the average of the films of a given director.
function moviesAverageOfDirector(array, director) {
  const {total, count} = array.reduce((acc, obj) => { 
    if (obj.director === director) {
      acc.total += obj.score;
      acc.count ++;
    }
    return acc;
  }
  , {total: 0, count: 0});
  if (count === 0) return Number((0).toFixed(2));
  let result = total / count;
  return Number(result.toFixed(2));
}

// Exercise 4:  Alphabetic order by title 
function orderAlphabetically(array) {
  const newArray = [...array].sort((a, b) => {
    if (a.title.toUpperCase() < b.title.toUpperCase()) return -1;
    if (a.title.toUpperCase() > b.title.toUpperCase()) return 1;
    return 0;
  }).slice(0,20);
  return newArray.map(obj => obj.title); 
}

// Exercise 5: Order by year, ascending
function orderByYear(array) {
  const sortedByYear = [...array].sort((a, b) => {
    if (a.year < b.year) return -1;
    if (a.year > b.year) return 1;
    if (a.title.toUpperCase() < b.title.toUpperCase()) return -1;
    if (a.title.toUpperCase() > b.title.toUpperCase()) return 1;
    return 0;
  })
  return sortedByYear;
}

// Exercise 6: Calculate the average of the movies in a category
function moviesAverageByCategory(array, category) {
  if (category == '') return null;
  const filmsCategory = array.filter(film => {
    return film.genre.includes(category);
  });
  if (filmsCategory) {
    const {total, count} = filmsCategory.reduce((acc, obj) => { 
      acc.total += obj.score;
      acc.count ++;
    return acc;
    }, {total: 0, count: 0});
  if (count === 0) return 0;
  let result = total / count;
  return Number(result.toFixed(2));
  }
}

// Exercise 7: Modify the duration of movies to minutes
function hoursToMinutes(array) {
  const result = array.map(obj => {
    const regex = /(?:(\d+)h\s*)?(?:(\d+)min)?/;
    const time = obj.duration.match(regex);
    if (!time) return console.log("Qué carajo pasa!");
    const hours = parseInt(time[1], 10) || 0;
    const minutes = parseInt(time[2], 10) || 0;
    const finalTime = (hours * 60) + minutes;
    return { ...obj, duration : finalTime};
  });
  return result;
}

// Exercise 8: Get the best film of a year
function bestFilmOfYear(array, year) {
  const result = array.filter(obj => obj.year === year).sort((a,b) => a.score < b.score ? 1 : -1);
  if (!result) return [];
  return [result[0]];
}



// The following is required to make unit tests work.
/* Environment setup. Do not modify the below code. */
if (typeof module !== 'undefined') {
  module.exports = {
    getAllDirectors,
    getMoviesFromDirector,
    moviesAverageOfDirector,
    orderAlphabetically,
    orderByYear,
    moviesAverageByCategory,
    hoursToMinutes,
    bestFilmOfYear,
  };
}
