import React, { useState } from 'react'

const HomePage = () => {
    const [bookNmae, setBookName] = useState('');
    const [booklist, setBookList] = useState([
       'Eloquent JavaScript',
        'Learning React',
        'Programming in C'
    ]);


    const handleAddBook = () => {
        if(bookNmae.trim() === '') {
            alert("Please set the book name!");
            return;
        };

        setBookList([...booklist, bookNmae]);
        setBookName('');

    }

    const handleDelete = (index) => {
        const newList = booklist.filter((_, i) => i!==index )
        setBookList(newList)
    }

  return (
    <>

        <div className='flex justify-center items-center py-15'>

<div>
    <h3 className='text-center text-3xl py-3 '>Todo App</h3>
<input type='text' placeholder='Plese Enter the book name' className='border  bg-white px-2 py-2 w-80 text-lg rounded-lg outline-none my-3' value={bookNmae} onChange={(e) => setBookName(e.target.value)}/>

    <button className='mx-5 text-xl bg-green-500 px-3 py-1.5 rounded-xl cursor-pointer' onClick={handleAddBook}>Add Book</button>
</div>

</div>
<div className='text-center px-20 text-lg '>
    <ul className='list-disc list-inside text-left inline-block'>
        {booklist.map((book, index) => (
            <li key={index} className='py-1'>{book} <span className='mx-5 cursor-pointer' onClick={() => handleDelete(index)}>❌</span></li>
        ))}
    </ul>
</div>

   


    </>
  )
}

export default HomePage
