import { useState } from "react";
import { myProjects } from "./myProjects";
import { motion, AnimatePresence } from "framer-motion";
import "./main.css";
export default function Main() {
  const [currentActive, setCurrentActive] = useState("all");
  const [arr, setArr] = useState(myProjects);
  function handleClick(buttonCategory) {
    setCurrentActive(buttonCategory);
    const newArr = myProjects.filter((item) => {
      const newFilteredArr = item.category.find((item) => {
        return item === buttonCategory;
      });
      return newFilteredArr === buttonCategory;
    });
    setArr(newArr);
  }
  return (
    <main className="flex">
      <section className="left-section flex">
        <button
          onClick={() => {
            setCurrentActive("all");
            setArr(myProjects);
          }}
          className={currentActive === "all" ? "active" : null}
        >
          All Projects
        </button>
        <button
          onClick={() => {
            handleClick("css");
          }}
          className={currentActive === "css" ? "active" : null}
        >
          HTML & CSS
        </button>
        <button
          onClick={() => {
            handleClick("js");
          }}
          className={currentActive === "js" ? "active" : null}
        >
          JavaScript
        </button>
        <button
          onClick={() => {
            handleClick("react");
          }}
          className={currentActive === "react" ? "active" : null}
        >
          React & MUI
        </button>
        <button
          onClick={() => {
            handleClick("node");
          }}
          className={currentActive === "node" ? "active" : null}
        >
          Node & Express
        </button>
      </section>
      <section className="flex right-section">
        <AnimatePresence>
        {arr.map((item) => {
          return (
            <motion.article
              layout
              initial={{ transform: "scale(0)" }}
              animate={{ transform: "scale(1)" }}
              transition={{type: "spring", damping: 8, stiffness: 50}}
              key={item.imgPath}
              className="card"
            >
              <img width={266} height={180} src={item.imgPath} alt="imgcard1" />
              <div style={{ width: "266px" }} className="box">
                <h3 className="title">{item.projectTitle}</h3>
                <p className="sub-title">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Necessitatibus dolorum iure ad illo corrupti.
                </p>
                <div className="card-footer flex">
                  <div className="flex icons">
                    <div className="icon-link" />
                    <div className="icon-github" />
                  </div>
                  <a href="##########" className="link flex">
                    more
                    <span className="icon-arrow-right" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
        </AnimatePresence>
      </section>
    </main>
  );
}
