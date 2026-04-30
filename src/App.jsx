import { useState } from "react";
import img from "./1000006548.jpg";
import Card from "./components/Card";
import "./index.css";
const works = [
  {
    id: 1,
    title: "踩地雷",
    link: "https://tzengyi-yun.github.io/Mine-Sweeper/"
  },
  {
    id: 2,
    title: "倒水管",
    link: "https://tzengyi-yun.github.io/Water-Color-Sort-0325/"
  },
  {
    id: 3,
    title: "個人網站",
    link: "https://tzengyi-yun.github.io/personal-website/"
  },
];

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* 💳 中間個人卡片（保留你的） */}
      <div className="container">
        <Card
          name="曾奕云"
          title="五專資工三甲"
          description="正在學習 React / UI / 網頁設計"
          email="5b2g0001@stust.edu.tw"
          github="https://github.com/TzengYi-Yun"
          image={img}
        />
      </div>

      {/* 🌊 海浪背景 */}
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>

      {/* 🚢 作品海 */}
      <div className="sea">
        <h2 className="title">🌊 我的作品</h2>

        <div className="boat-area">
          {works.map((w) => (
            <a
              key={w.id}
              className="boat"
              href={w.link}
              target="_blank"
              rel="noreferrer"
            >
              🚢 {w.title}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}


export default App;