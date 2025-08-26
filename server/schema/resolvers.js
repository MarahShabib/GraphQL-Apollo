const { UserList, MovieList  } = require("../FakeData");
const _ = require('lodash');



const resolvers = {
  // Resolvers for Query
  Query: {

    // USER RESOLVERS
    users: () => {
      return UserList;
    },
    user: (_, args) => {
 
      const id = Number(args.id);

      return UserList.find(u => u.id === id) || null;

    },

    //// MOVIE RESOLVERS
    movies: () => {
      return MovieList;
    },
    movie: (_, args) => {
      
      const name = args.name
      return MovieList.find(u => u.name === name) || null;

    },
  },
 
  // resolvers for User
 User: {
    favoriteMovies: () => {
        return MovieList.filter(movie => movie.yearOfPublication >= 2000 && movie.yearOfPublication <= 2010);

    }

 },

 Mutation:{
    createUser: (parent, args) =>{
        const user=args.input;
        const lastId = UserList[UserList.length - 1].id;
      
        user.id = lastId + 1;
        console.log(user.id);
        UserList.push(user);
        return user;
    },
   
    updateUsername: (_, args) => {
      const id = Number(args.input.id);    
      console.log (id)      
      const newUsername = args.input.newUsername;
      const user = UserList.find(u => u.id === id);
      if (!user) return null;

      user.username = newUsername;
      return user;
    },
     deleteUser: (_, args) => {
       const id = Number(args.id);

  const userIndex = UserList.findIndex(u => u.id === id);
  if (userIndex === -1) return null; // user not found

  // remove the user from array
  const deletedUser = UserList.splice(userIndex, 1)[0];

  return deletedUser; // return deleted user
    },



  },
  
};

module.exports = { resolvers };
