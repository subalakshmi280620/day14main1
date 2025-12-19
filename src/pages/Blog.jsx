import BlogForm from "../components/BlogForm";
import BlogList from "../components/BlogList";
import useLocalStorage from "../hooks/useLocalStorage";
import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Blog = () => {
  const [posts, setPosts] = useLocalStorage("posts", []);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const addPost = (post) => {
    setPosts([...posts, post]);
  };

  useEffect(() => {
    document.title = posts.length
      ? posts[posts.length - 1].title
      : "My Blog";
  }, [posts]);

  return (
    <div className={theme}>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

      <BlogForm addPost={addPost} />
      <BlogList posts={posts} />
    </div>
  );
};

export default Blog;
