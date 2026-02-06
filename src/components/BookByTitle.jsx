
import useFetch from "../useFetch"
const BookByTitle = ({title}) => {
const { data, loading, error } = useFetch(`https://be-4-assignment1-nine-alpha.vercel.app/books/title/${title}`,);

console.log(data);

return data ? (<div>
    <h2>{data.title}</h2>
    <p><b>Author:</b> {data.author}</p>
    <p><b>Release Year:</b> {data.publishedYear}</p>
    <p><b>Genre:</b> {data?.genre?.join(", ")}</p>
    

    </div>) : (loading && <p>Loading...</p>);
    
   

};

export default BookByTitle