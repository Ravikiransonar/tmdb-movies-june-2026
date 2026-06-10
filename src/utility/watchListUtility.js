export const ALL_GENRE = "All Genre";

export const MOVIE_GENRE_MAPPING = [
  {
    id: 28,
    name: "Action",
  },
  {
    id: 12,
    name: "Abenteuer",
  },
  {
    id: 16,
    name: "Animation",
  },
  {
    id: 35,
    name: "Komödie",
  },
  {
    id: 80,
    name: "Krimi",
  },
  {
    id: 99,
    name: "Dokumentarfilm",
  },
  {
    id: 18,
    name: "Drama",
  },
  {
    id: 10751,
    name: "Familie",
  },
  {
    id: 14,
    name: "Fantasy",
  },
  {
    id: 36,
    name: "Historie",
  },
  {
    id: 27,
    name: "Horror",
  },
  {
    id: 10402,
    name: "Musik",
  },
  {
    id: 9648,
    name: "Mystery",
  },
  {
    id: 10749,
    name: "Liebesfilm",
  },
  {
    id: 878,
    name: "Science Fiction",
  },
  {
    id: 10770,
    name: "TV-Film",
  },
  {
    id: 53,
    name: "Thriller",
  },
  {
    id: 10752,
    name: "Kriegsfilm",
  },
  {
    id: 37,
    name: "Western",
  },
];

export const getGenreFromId = (genre_id) => {
  const genreObj = MOVIE_GENRE_MAPPING.find(
    (genre_obj) => genre_obj.id === genre_id,
  );
  return genreObj.name;
};

export const filterBasedOnGenre = (movieList, selectedGenre) => {
  if(selectedGenre === ALL_GENRE) {
    return movieList;
  } else {
    return movieList.filter((movie)=> {
      if(getGenreFromId(movie.genre_ids[0]) === selectedGenre) {
        return true;
      } else {
        return false;
      }
    })
  }

}

export const filterBasedOnSearch = (movieList, searchValue)=> {
  return movieList.filter((movie)=> {
    if(movie.title.toLowerCase().includes(searchValue.toLowerCase())) {
      return true
    } else {
      return false;
    }
  })
}