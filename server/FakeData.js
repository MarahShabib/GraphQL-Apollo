const UserList = [
  {
    id: 1,
    name: "Marah",
    username: "Marah",
    age: 27,
    nationality: "Palestinian",
    friends: [
      {
        id: 2,
        name: "Peter",
        username: "Peter",
        age: 20,
        nationality: "Canadian"
      },
      {
        id: 3,
        name: "Sarah",
        username: "Sarah",
        age: 25,
        nationality: "Palestinian"
      }
    ]
  },
  {
    id: 2,
    name: "Peter",
    username: "Peter",
    age: 20,
    nationality: "Canadian"
  },
  {
    id: 3,
    name: "Sarah",
    username: "Sarah",
    age: 25,
    nationality: "Palestinian"
  }
];

const MovieList = [
  {
     id: 1,
     name: "Harry Potter",
     yearOfPublication: 2012,
     isInTheaters: true
  },
  {
     id: 2,
     name: "Interstellar",
     yearOfPublication: 2007,
     isInTheaters: true
  }

];



module.exports = { UserList, MovieList };

