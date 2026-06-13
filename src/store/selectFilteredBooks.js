export const selectFilteredBooks=(state)=>{

    const {books,filter}=state.books;
    if (filter==='Read') return books.filter((b)=>b.isRead);
    if(filter==='Unread') return books.filter((b)=>!b.isRead);
    return books;
}

export default selectFilteredBooks;