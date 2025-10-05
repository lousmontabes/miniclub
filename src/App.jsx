import { useState } from "react";
import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const title = "miniclub";

  const communities = [
    {
      id: 1,
      name: "Pizza gang",
      description: "A community for pizza lovers to share recipes and tips.",
      headerPicture:
        "https://plus.unsplash.com/premium_photo-1753820185586-f8daf3f5e2d5?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "code nerds",
      description:
        "A community for code enthusiasts to share tips and resources.",
      headerPicture:
        "https://images.unsplash.com/photo-1607706189992-eae578626c86?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "magic the gathering",
      description:
        "A community for Magic: The Gathering players to discuss strategies and decks.",
      headerPicture:
        "https://images.unsplash.com/photo-1732944710507-feecdfb4f2c1?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const posts = [
    {
      title: "How to optimize React performance?",
      preview: "Tips and tricks for making your React apps faster.",
    },
    {
      title: "Vite vs. Webpack: Which to choose?",
      preview:
        "A quick comparison of build tools for modern frontend projects.",
    },
    {
      title: "Best practices for component design",
      preview: "Guidelines to write reusable and maintainable components.",
    },
  ];

  const [isHovered, setIsHovered] = useState(true);
  const [currentCommunity, setCurrentCommunity] = useState(null);
  const [currentPost, setCurrentPost] = useState(null);

  // Trigger animation on first load, then allow hover to control it
  // Animation will stop after initial load unless hovered
  // Optionally, you can use useEffect to reset isHovered to false after a delay
  // For example:
  useEffect(() => {
    const timer = setTimeout(() => setIsHovered(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const openCommunity = (id) => {
    setCurrentCommunity(communities.find((c) => c.id === id));
  };

  return (
    <>
      <div className="flex items-center gap-6 justify-center h-screen p-4">
        <div className="flex flex-col gap-3 mb-6">
          <div
            className=""
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {title.split("").map((char, idx) => (
              <div
                key={idx}
                className={`jump ${isHovered ? "animate" : ""}`}
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
              >
                {char}
              </div>
            ))}
          </div>
          <div
            className="bg-white p-8 rounded shadow border text-left w-60"
            style={{ boxShadow: "3px 3px 0px 0px lightgrey" }}
          >
            <ul>
              {communities.map((community) => (
                <li
                  key={community.id}
                  className="cursor-pointer hover:font-bold"
                  onClick={() => openCommunity(community.id)}
                >
                  {community.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {currentCommunity && (
          <div
            className="relative p-4 border rounded w-200 h-full mt-2 mb-2"
            style={{ boxShadow: "3px 3px 0px 0px lightgrey" }}
          >
            <button
              className="absolute top-0 right-1 text-gray-400 hover:text-black text-xl font-bold focus:outline-none cursor-pointer"
              style={{ lineHeight: "100%" }}
              onClick={() => {
                setCurrentCommunity(null);
                setCurrentPost(null);
              }}
              aria-label="Close community pane"
            >
              ×
            </button>
            <div className="border-b pb-4 border-gray-300">
              <img
                src={currentCommunity.headerPicture}
                alt="Community header"
                className="w-full h-32 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-bold mb-2">
                {currentCommunity.name}
              </h2>
              <p>{currentCommunity.description}</p>
            </div>
            <ul className="mt-8 text-left" style={{ lineHeight: "100%" }}>
              {posts.map((post, idx) => (
                <li
                  key={idx}
                  className="mb-4 cursor-pointer hover:underline flex gap-3 items-start"
                  onClick={() => setCurrentPost(post)}
                >
                  <img
                    src={
                      "https://plus.unsplash.com/premium_vector-1736247732924-1a70ebcda9ca?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    }
                    alt={post.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-col">
                    <div>
                      <strong>{post.title}</strong>
                    </div>
                    <div className="text-gray-600 text-sm">{post.preview}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {currentPost && (
          <div
            className="relative p-4 border rounded w-200 h-full mt-2 mb-2"
            style={{ boxShadow: "3px 3px 0px 0px lightgrey" }}
          >
            <button
              className="absolute top-0 right-1 text-gray-400 hover:text-black text-xl font-bold focus:outline-none cursor-pointer"
              style={{ lineHeight: "100%" }}
              onClick={() => setCurrentPost(null)}
              aria-label="Close post pane"
            >
              ×
            </button>
            {currentPost.title}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
