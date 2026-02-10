import React from "react";
import Header from "./component/Header";

const App = () => {
  return (
    <div className="container">
      <Header />
      <div className="text-purple-200 flex flex-col items-center justify-center p-4 border-gray-800 border-2">
        <span>
          React (also known as React.js or ReactJS) is a free and open-source
          front-end
        </span>

        <span>
          JavaScript library for building user interfaces based on components.It
          is maintained by
        </span>
        <span>
          Meta (formerly Facebook) and a community of individual developers and
          companies.
        </span>
        <span>
          React can be used to develop single-page, mobile, or server-rendered
          applications
        </span>
        <span>
          with frameworks like Next.js. Because React is only concerned with the
          user interface
        </span>
        <span>
          and rendering  components to the DOM, React applications often rely on libraries for
        </span>

        <span>routing and other client-side functionality. </span>
        <span> You can find the React doc at https://react.dev/</span>
      </div>
    </div>
  );
};

export default App;
