
import Homepage from "./views/Homepage.jsx";
import Info from "./views/Info.jsx";
import Details from "./views/Details.jsx";
import Layout from "./components/Layout.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./assets/router/router.jsx";
import { UserContextProvider } from "./components/content/UserContext.jsx";
import useFetch from "./hooks/useFetch.js";
import { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const data = useFetch(url,url);
  
  return (
    <>
    <UserContextProvider>
      <RouterProvider router={router}/>
      </UserContextProvider>

      <h1>Titles Posts</h1>
      <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>
      <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>
      <ul>
        {data && data.map((post)=> <li key={post.id}>{post.title || post.name}</li>)}
      </ul>
    </>
  );
}

export default App;



