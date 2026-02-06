
import useFetch from "../useFetch"
const BooksByAuthor = ({author}) => {
const { data, loading, error } = useFetch(`https://be-4-assignment1-nine-alpha.vercel.app/books/author/${author}`,);

console.log(data);

return data ? (<div>
    <h2>Book by {data[0]?.author}</h2>
     <ul>
  {data?.map((book) => (
    <li key={book.id}>{book.title}</li>
  ))}
</ul>
    

    </div>) : (loading && <p>Loading...</p>);
    
   
};

export default BooksByAuthor