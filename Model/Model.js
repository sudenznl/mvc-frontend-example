
export const model = 
{    
    "kullanicilar":
    [
        {
            "id": 1,
            "name":"Sude",
            "surname":"Ünlü",
            "age":22,
            "city":"Ankara"
        },
        {
            "id": 2,
            "name":"Emine",
            "surname":"Ünlü",
            "age":23,
            "city":"Ankara"
        },
        {
            "id": 3,
            "name":"Zeynep",
            "surname":"İlhan",
            "age":22,
            "city":"Ankara"
        },
        {
            "id": 4,
            "name":"Yağmur",
            "surname":"Kutlu",
            "age":24,
            "city":"Ankara"
        },
        {
            "id": 5,
            "name":"Halenur",
            "surname":"Kıllı",
            "age":22,
            "city":"Adana"
        },
        {
            "id": 6,
            "name":"Ebrar",
            "surname":"Ünlü",
            "age":19,
            "city":"Konya"
        },
        {
            "id": 7,
            "name":"Alperen",
            "surname":"Ünlü",
            "age":12,
            "city":"Ankara"
        }
    ],

      getUsers() {
    return this.kullanicilar;
  },

    // Kullanıcı ekleme :
    addUser(user) {
        const newId = this.kullanicilar.length + 1;
        this.kullanicilar.push({ id: newId, ...user });
    }
}