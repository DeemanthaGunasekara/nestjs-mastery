export class UsersService{
      users: {id: number, name: string, age: number, gender: string, isMarried: boolean}[] = [
        {id: 1, name: 'john', age: 28, gender: 'male', isMarried: false},
        {id: 2, name: 'smith', age: 48, gender: 'male', isMarried: true},
        {id: 3, name: 'jane', age: 32, gender: 'female', isMarried: true}
    ]

    getAllUsers() {
        return this.users;
    }

    getUserById(id: number) {
        return this.users.find(x=>x.id === id);
    }

    createUser(user: {id: number, name: string, age: number, gender: string, isMarried: boolean}) {
        this.users.push(user);
        
    }

}