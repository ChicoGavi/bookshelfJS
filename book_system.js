window.addEventListener("load", () => {
    const form = document.querySelector('#form');
    const bookshelf = document.querySelector('#bookshelf');

    
    let books = [];
    
    loadLocalStorage();
    
    
    form.addEventListener( 'submit' , (event) => {
        event.preventDefault();
        addBooks();

    })

    bookshelf.addEventListener('click', (e) => {
        if(e.target.closest('.btn-delete')){
            const bookDelete = e.target.closest("tr").querySelector('th').textContent;
            
            books = books.filter((value) => {
                return  !(value.bookName.includes(bookDelete.trim()));
            })

            deleteLocalStorage(bookDelete.trim());
            showBooks();
            
            console.log(books);

        }
        
        if (e.target.closest('.btn-edit')){
            const idBook = parseInt(e.target.closest("tr").querySelector('td').textContent.trim());
            const bookEdit = books[idBook-1]

            document.querySelector('#bookName').value = bookEdit.bookName;
            document.querySelector('#authorName').value = bookEdit.authorName;
            document.querySelector('#bookDescription').value = bookEdit.bookDescription;
            document.querySelector('#pagesNumber').value = bookEdit.bookPages;

            books.splice(idBook-1,1);
            deleteLocalStorage(bookEdit);
        }
        
    })
    
    
    
    

    function addBooks() {
        const bookName = document.querySelector('#bookName').value;
        const authorName = document.querySelector('#authorName').value;
        const bookDescription = document.querySelector('#bookDescription').value;
        const bookPages = parseInt(document.querySelector('#pagesNumber').value) ;

        if(bookName && authorName && bookDescription && !isNaN(bookPages)){
            const book = {
                bookName,
                authorName,
                bookDescription,
                bookPages
            }
            
            books.push(book);
            showBooks();
            setlocalStorage(book);
            clearInputs(bookName, authorName, bookDescription);
            
            
        } 
        else{
            alert('Fill all the fields correctly' )
        }
        
        
    }
    function showBooks() {
        const newBooks = books.map((value, index) => {
           return  `
            <tr class="odd:bg-neutral-primary even:bg-neutral-secondary-soft border-b border-default">
                <td class="px-6 py-4">
                    ${index+1}
                </td>
                <th scope="row" class="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    ${value.bookName}
                </th>
                <td class="px-6 py-4">
                    ${value.authorName}
                </td>
                <td class="px-6 py-4">
                    ${value.bookDescription}
                </td>
                <td class="px-6 py-4">
                    ${value.bookPages}
                </td>
                <td class="px-6 py-4">
                    <a href="#" class="btn-edit font-medium text-fg-brand hover:underline">Edit</a>
                    <a href="#" class="btn-delete font-medium text-fg-brand hover:underline">Remove</a>
                </td>
            </tr>
            `
        })
        document.querySelector('#bookshelf').innerHTML = newBooks.join(' ');
    }
    
    function loadLocalStorage() {
        const userBook =  JSON.parse(localStorage.getItem('userBook') || '[]');
        userBook.forEach((element) => books.push(element))

        showBooks();
    }
    
    function clearInputs(){
        document.querySelector('#bookName').value = '';
        document.querySelector('#authorName').value = '';
        document.querySelector('#bookDescription').value = '';
        document.querySelector('#pagesNumber').value = '';
        
    }
    
    function setlocalStorage(book) {
        const userBook =  JSON.parse(localStorage.getItem('userBook') || '[]');
        userBook.push(book);
        
        localStorage.setItem('userBook', JSON.stringify(userBook));
    }
    
    function deleteLocalStorage(bookDelete) {
        const userBook =  JSON.parse(localStorage.getItem('userBook') || '[]');
        
        localStorage.setItem('userBook', JSON.stringify(userBook.filter((value) => {
            return  !(value.bookName.includes(bookDelete));
        })));
        
    }
    
    
    
});