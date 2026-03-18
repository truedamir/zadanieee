import { useState } from "react";
import Card from "./Card";

function Main() {
  const [message, setMessage] = useState("");
  const [bgColor, setBgColor] = useState("white");
  const [showText, setShowText] = useState(true);

  const cards = [
    { id: 1, title: "React", text: "React нужен для создания интерфейсов." },
    { id: 2, title: "CSS", text: "CSS нужен для оформления сайта." },
    { id: 3, title: "JavaScript", text: "JavaScript добавляет логику." }
  ];

  function showMessage() {
    setMessage("Привет! Кнопка работает правильно.");
  }

  function changeColor() {
    if (bgColor === "white") {
      setBgColor("lightblue");
    } else {
      setBgColor("white");
    }
  }

  function toggleText() {
    setShowText(!showText);
  }

  return (
    <main className="main" style={{ backgroundColor: bgColor }}>
      <h2>Основной блок сайта</h2>

      <div className="buttons">
        <button onClick={showMessage}>Показать сообщение</button>
        <button onClick={changeColor}>Изменить цвет фона</button>
        <button onClick={toggleText}>Показать/скрыть текст</button>
      </div>

      {message && <p className="message">{message}</p>}

      {showText && (
        <p className="info-text">
          Это текст, который можно скрывать и показывать.
        </p>
      )}

      <div className="card-container">
        {cards.map((card) => (
          <Card key={card.id} title={card.title} text={card.text} />
        ))}
      </div>
    </main>
  );
}

export default Main;