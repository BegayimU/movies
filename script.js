let moviesArray = [
    {
        imgUrl: 'https://i.pinimg.com/1200x/de/ac/dc/deacdc5824c52283db2d5a55a8c67724.jpg',
        name: 'Interstellar',
        price: 350,
        title: 'Фантастика о космосе и времени'
    },
    {
        imgUrl: 'https://i.pinimg.com/736x/7c/22/18/7c221896796b9c3bc1f462f68957402d.jpg',
        name: 'Inception',
        price: 300,
        title: 'Сны, слои реальности и экшн'
    },
    {
        imgUrl: 'https://i.pinimg.com/736x/b1/59/00/b1590048e07fc20879084784da3f2c6b.jpg',
        name: 'Avatar',
        price: 280,
        title: 'Фантастический мир Пандоры'
    },
    {
        imgUrl: 'https://i.pinimg.com/1200x/83/9a/04/839a046d5787aa573073ae170a07ed4a.jpg',
        name: 'The Dark Knight',
        price: 320,
        title: 'Легендарный фильм о Бэтмене'
    },
    {
        imgUrl: 'https://i.pinimg.com/736x/2a/b5/14/2ab51409bf2df8b4b42078cb31ff9e1f.jpg',
        name: 'Dune',
        price: 360,
        title: 'Эпическая научная фантастика'
    },
     {
        imgUrl: 'https://i.pinimg.com/736x/bb/0e/f9/bb0ef99b7d71bb27e22f57d2156b7b5d.jpg',
        name: 'The Shawshank Redemption',
        price: 290,
        title: 'Легендарная драма о надежде и свободе'
    },
    {
        imgUrl: 'https://i.pinimg.com/1200x/16/45/9b/16459b5858edf81a707da0161d8eaea1.jpg',
        name: 'The Lord of the Rings',
        price: 340,
        title: 'Эпическое фэнтези про Средиземье'
    },
    {
        imgUrl: 'https://i.pinimg.com/1200x/02/6b/0d/026b0d4dab1abe1c5f4460d6a45ae2ab.jpg',
        name: 'Forrest Gump',
        price: 270,
        title: 'Трогательная история об удивительной жизни'
    },
    {
        imgUrl: 'https://i.pinimg.com/736x/6f/e4/17/6fe417a117cd47a837cb4bb19ac03169.jpg',
        name: 'The Matrix',
        price: 310,
        title: 'Культовая киберпанк фантастика'
    }
]

let products = document.getElementById('products')

const Render = () => {
    moviesArray.forEach(movie => {
        let div = document.createElement('div')
        div.className = 'card'

        div.innerHTML = `    
        <div class="img_block">
            <img src="${movie.imgUrl}" alt="${movie.name}">
        </div>
        <div class="content_block">
            <h3>${movie.name}</h3>
            <p><strong>${movie.price} ₽</strong></p>
            <p>${movie.title}</p>
        </div>    
        ` 
        products.append(div)
    })
}
Render() 